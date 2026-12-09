// Routing rules: turn the score into an action. Plain rules, no model, easy to audit.
// Same rules as src/leadqual/routing.py. Safety rules come before the tier.
const REVIEW_THRESHOLD = 0.6;  // below this confidence, a person decides

const out = [];
for (const [i, item] of $input.all().entries()) {
  const lead = $('Lead for the model').itemMatching(i).json;
  const result = item.json.output;
  let route, reason;
  if (lead.flags.includes('injection_suspected') || result.injection_suspected) {
    [route, reason] = ['human_review', 'suspected prompt injection'];
  } else if (result.confidence < REVIEW_THRESHOLD) {
    [route, reason] = ['human_review', `low confidence (${result.confidence.toFixed(2)} < ${REVIEW_THRESHOLD})`];
  } else if (result.tier === 'hot' || result.tier === 'warm') {
    [route, reason] = ['crm', `${result.tier} lead`];
  } else if (result.tier === 'cold') {
    [route, reason] = ['nurture', 'cold lead, kept for the nurture list'];
  } else {
    [route, reason] = ['drop', 'not a lead: ' + (result.reasons[0] || 'no reason given')];
  }
  out.push({ json: { ...lead, ...result, route, route_reason: reason } });
}
return out;
