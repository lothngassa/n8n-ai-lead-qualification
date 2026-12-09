// Lead for the model: render the lead as the model will read it.
// Same as build_user_message() in src/leadqual/scorer.py. Name and full email address are left
// out on purpose: they do not help scoring, so they do not need to leave our systems. Today's date is
// given because a model does not know it, and timelines ("go-live in February") depend on it.
const TAG = /<\s*\/?\s*lead_data\s*>/gi;
const FIELDS = ['channel', 'form_page', 'email_domain', 'company', 'job_title', 'country', 'fleet_size',
                'subject', 'message', 'signature'];

const today = new Date().toISOString().slice(0, 10);
const out = [];
for (const item of $input.all()) {
  const lead = item.json;
  // Remove our delimiter from the lead text so it cannot close the block early.
  const body = FIELDS.filter(k => lead[k]).map(k => `${k}: ${String(lead[k]).replace(TAG, '[tag removed]')}`).join('\n');
  const signals = lead.flags.length ? lead.flags.join(', ') : 'none';
  out.push({ json: { ...lead, user_message: `Pre-check signals: ${signals}\nToday's date: ${today}\n\n<lead_data>\n${body}\n</lead_data>` } });
}
return out;
