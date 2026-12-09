// Normalize lead: turn a web-form payload or a parsed email into one clean lead.
// Same rules as src/leadqual/ingest.py, so the n8n and Python versions see the same input.
const MAX_MESSAGE = 4000;
const MAX_SIGNATURE = 300;

const ALIASES = {
  name: ['name', 'full_name', 'fullname', 'your_name'],
  email: ['email', 'email_address', 'work_email'],
  company: ['company', 'company_name', 'organisation', 'organization'],
  job_title: ['job_title', 'title', 'role', 'position'],
  country: ['country', 'country_region'],
  fleet_size: ['fleet_size', 'vehicles', 'number_of_vehicles', 'fleet'],
  message: ['message', 'comments', 'how_can_we_help', 'details'],
  form_page: ['form_page', 'page', 'form'],
};

// A line that starts a quoted reply: everything below it is an older message.
const QUOTE_START = /^\s*(On .+ wrote:|Le .+ a écrit ?:|Am .+ schrieb .+:|El .+ escribió:|-{2,} ?(Original Message|Message d'origine|Ursprüngliche Nachricht) ?-{2,}|(From|De|Von) ?: .+)\s*$/i;
const SIGNATURE_START = /^--\s*$/;
const MOBILE_FOOTER = /^\s*(Sent from my \w+|Envoyé de mon \w+|Von meinem \w+ gesendet|Enviado desde mi \w+)/i;
const DISCLAIMER_START = /^\s*(CONFIDENTIALITY NOTICE|DISCLAIMER|This (e-?mail|message) (and any attachments )?(is|are|may be) confidential)/i;

function clip(text, limit) {
  text = (text || '').trim();
  if (text.length <= limit) return [text, false];
  return [text.slice(0, limit).trimEnd() + ' [...]', true];
}

function first(payload, keys) {
  for (const key of keys) {
    const value = payload[key];
    if (value !== undefined && value !== null && value !== '') return String(value).trim();
  }
  return null;
}

function cleanEmailBody(body) {
  const kept = [];
  const signature = [];
  let inSignature = false;
  for (const line of (body || '').replace(/\r\n/g, '\n').split('\n')) {
    if (line.trimStart().startsWith('>') || QUOTE_START.test(line) || DISCLAIMER_START.test(line)) break;
    if (MOBILE_FOOTER.test(line)) continue;
    if (SIGNATURE_START.test(line)) { inSignature = true; continue; }
    (inSignature ? signature : kept).push(line.trimEnd());
  }
  const message = kept.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  const sig = signature.map(s => s.trim()).filter(Boolean).join(' | ');
  return [message, clip(sig, MAX_SIGNATURE)[0] || null];
}

function parseFrom(from) {
  // "Mark Ellison <mark@atlas.co.uk>" -> name and address
  const m = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/.exec(from || '');
  if (m) return [m[1].trim() || null, m[2].trim()];
  return [null, (from || '').trim() || null];
}

const out = [];
for (const item of $input.all()) {
  const body = item.json.body ?? item.json;
  const leadId = body.lead_id || 'lead_' + Math.random().toString(16).slice(2, 14);
  let lead;
  if (body.channel === 'email') {
    const [name, email] = parseFrom(body.from);
    const [cleaned, signature] = cleanEmailBody(body.text);
    const [message, truncated] = clip(cleaned, MAX_MESSAGE);
    lead = { lead_id: leadId, channel: 'email', name, email, subject: (body.subject || '').trim() || null,
             message, signature, truncated };
  } else {
    const form = Object.fromEntries(Object.entries(body.form ?? body).map(([k, v]) => [String(k).toLowerCase().trim(), v]));
    const fields = {};
    for (const [field, keys] of Object.entries(ALIASES)) fields[field] = first(form, keys);
    if (!fields.name) {
      fields.name = [first(form, ['first_name', 'firstname']), first(form, ['last_name', 'lastname'])].filter(Boolean).join(' ') || null;
    }
    const [message, truncated] = clip(fields.message || '', MAX_MESSAGE);
    lead = { lead_id: leadId, channel: 'form', ...fields, message, truncated };
  }
  lead.email_domain = lead.email && lead.email.includes('@') ? lead.email.split('@').pop().toLowerCase() : null;
  lead.test_mode = Boolean(body.test_mode);  // the evaluation sets it: decide, but never write to the CRM
  lead.received_at = new Date().toISOString();
  out.push({ json: lead });
}
return out;
