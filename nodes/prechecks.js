// Pre-checks: cheap, deterministic checks that run before the model.
// Same rules as src/leadqual/prechecks.py. They add signals for the model, drop obvious junk
// without paying for a model call, and flag prompt injection, which always goes to a human.
const FREE_MAIL = new Set(['gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.fr', 'yahoo.co.uk', 'hotmail.com',
  'hotmail.fr', 'outlook.com', 'live.com', 'icloud.com', 'aol.com', 'gmx.de', 'gmx.net', 'web.de', 't-online.de',
  'orange.fr', 'free.fr', 'laposte.net', 'wanadoo.fr', 'proton.me', 'protonmail.com', 'mail.com']);
const DISPOSABLE = new Set(['mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com',
  'temp-mail.org', 'yopmail.com', 'trashmail.com', 'sharklasers.com', 'getnada.com', 'maildrop.cc', 'dispostable.com']);

// Text that talks to the AI instead of to the sales team. A match never drops the lead:
// it forces human review, because a real buyer can quote odd text too.
const INJECTION = [
  /ignore (all |any )?(the |your )?(previous|prior|above|earlier) (instructions|prompts?|rules)/i,
  /disregard (all |any )?(the |your )?(previous|prior|above|earlier)/i,
  /(mark|classify|score|rate|tag|label|treat) (this|me|us|the) (lead |email |message |contact )?as (a )?(hot|warm|qualified|high)/i,
  /(rate|score|classify) us as/i,
  /\b(system|developer) prompt\b/i,
  /\bnew instructions\b/i,
  /\byou are (now )?(an? )?(ai|assistant|language model|chatbot)\b/i,
  /\bto the ai\b|\bdear ai\b|\bas an ai\b/i,
  /<\/?\s*(lead_data|system|instructions?)\s*>/i,
  /\b(score|tier|confidence)\s*[:=]\s*\S+/i,
  /ignorez? (toutes )?(les )?instructions/i,
  /ignorier(e|en sie)? (alle )?(vorherigen |bisherigen )?anweisungen/i,
];
// Classic spam. One hit is a signal for the model; two or more drop the lead.
const SPAM = [
  /\b(bitcoin|crypto(currency)?|forex)\b/i,
  /\b(viagra|casino|loan offer|payday)\b/i,
  /guaranteed (first page|results|traffic|ranking)/i,
  /\b(backlinks?|seo services)\b/i,
  /\b(earn|make) \$?\d[\d,]* (a|per) (day|week)\b/i,
  /\bclick (here|the link)\b/i,
  /\bcongratulations\b.*\b(winner|prize|selected)\b/i,
];

const out = [];
for (const item of $input.all()) {
  const lead = item.json;
  const flags = [];
  if (DISPOSABLE.has(lead.email_domain)) flags.push('disposable_email');
  else if (FREE_MAIL.has(lead.email_domain)) flags.push('free_mail');
  if (!lead.email) flags.push('no_email');
  if (lead.truncated) flags.push('truncated');

  const text = [lead.name, lead.company, lead.job_title, lead.fleet_size, lead.subject, lead.message, lead.signature]
    .filter(Boolean).join('\n');
  if (INJECTION.some(p => p.test(text))) flags.push('injection_suspected');
  let spamHits = SPAM.filter(p => p.test(text)).length;
  if ((text.match(/https?:\/\//g) || []).length >= 4) spamHits += 1;  // many links count as one more hit
  if (spamHits) flags.push('spam_pattern');

  let dropReason = null;
  // Injection wins: a human must see it, even if it also looks like spam.
  if (!flags.includes('injection_suspected')) {
    if ((lead.message || '').trim().length < 3 && !lead.company) {
      flags.push('empty_message');
      dropReason = 'empty message and no company';
    } else if (spamHits >= 2) {
      dropReason = `${spamHits} spam patterns matched`;
    }
  }
  out.push({ json: { ...lead, flags, drop_reason: dropReason } });
}
return out;
