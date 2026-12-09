// Scoring failed: the model call failed or returned something unusable. A person decides.
return $input.all().map((item, i) => ({ json: {
  ...$('Lead for the model').itemMatching(i).json, tier: null, score: null, confidence: null, reasons: [],
  next_action: 'Review this lead by hand', route: 'human_review', route_reason: 'scoring failed',
  error: String(item.json.error?.message ?? item.json.error ?? 'unknown error').slice(0, 300),
} }));
