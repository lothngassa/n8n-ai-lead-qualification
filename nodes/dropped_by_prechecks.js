// Dropped by pre-checks: obvious junk, decided without a model call (no AI cost).
return $input.all().map(item => ({ json: {
  ...item.json, tier: 'not_a_lead', score: 0, confidence: 1, reasons: [], next_action: 'No action',
  route: 'drop', route_reason: `pre-check: ${item.json.drop_reason}`,
} }));
