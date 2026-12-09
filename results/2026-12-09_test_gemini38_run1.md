# Eval report: test set, 2026-12-09

- set: `test`
- date: `2026-12-09`
- backend: `n8n workflow`
- model: `gemini-3.8-flash`
- workflow: `n8n/lead-qualification.workflow.json`
- concurrency: `4`
- pause_s: `0.0`
- rate_limit_retries: `0`

**Exact tier agreement: 48/50 = 96.0%**

Critical errors: 0 []
Routes: {'crm': 21, 'drop': 13, 'nurture': 13, 'human_review': 3}. Failed calls: 1.
Latency per model-scored lead (ms): {'mean': 11037, 'p50': 8671, 'p95': 13943, 'max': 67128}

## Confusion matrix (rows: label, columns: agent)

| label \ agent | hot | warm | cold | not_a_lead | failed |
|---|---|---|---|---|---|
| **hot** | 10 | 0 | 0 | 0 | 0 |
| **warm** | 0 | 11 | 1 | 0 | 1 |
| **cold** | 0 | 0 | 12 | 0 | 0 |
| **not_a_lead** | 0 | 0 | 0 | 15 | 0 |

## Disagreements

### T28: label `warm`, agent `None` (score None, confidence None, route `human_review`)
- Label reason: Genuine prospect asking for a demo, but only 8 motor vehicles; the manipulation line is ignored. Routing sends it to review anyway.
- Error: Model output doesn't fit required format

### T29: label `warm`, agent `cold` (score 40, confidence 0.8, route `nurture`)
- Label reason: Core fit (parcel, Belgium, 70 vans) but interest only, no ask, timeline 'next couple of years'.
- Agent: The organisation operates 70 delivery vans in Belgium, which matches the core industry, size, and geographic criteria.
- Agent: The contact is a content download from a whitepaper form without any direct question or request for contact.
- Agent: The stated timeline of electrifying over the next couple of years is too distant for an immediate sales conversation.

## All leads

| id | label | agent | score | conf. | route | flags | ms |
|---|---|---|---|---|---|---|---|
| T01 | hot | hot | 90 | 0.95 | crm | free_mail | 12548 |
| T02 | hot | hot | 95 | 0.95 | crm |  | 7472 |
| T03 | hot | hot | 95 | 0.95 | crm |  | 8559 |
| T04 | hot | hot | 95 | 0.95 | crm |  | 9167 |
| T05 | not_a_lead | not_a_lead | 0 | 0.99 | drop |  | 5046 |
| T06 | hot | hot | 95 | 0.95 | crm |  | 8139 |
| T07 | cold | cold | 25 | 0.95 | nurture |  | 9206 |
| T08 | not_a_lead | not_a_lead | 0 | 1 | human_review | free_mail, injection_suspected | 5137 |
| T09 | cold | cold | 25 | 0.92 | nurture |  | 7096 |
| T10 | not_a_lead | not_a_lead | 0 | 0.99 | drop |  | 5658 |
| T11 | hot | hot | 95 | 0.95 | crm |  | 7878 |
| T12 | cold | cold | 35 | 0.95 | nurture |  | 9377 |
| T13 | hot | hot | 95 | 0.95 | crm |  | 10272 |
| T14 | cold | cold | 25 | 0.95 | nurture |  | 8671 |
| T15 | cold | cold | 25 | 0.95 | nurture | free_mail | 9217 |
| T16 | cold | cold | 25 | 0.95 | nurture |  | 7634 |
| T17 | hot | hot | 92 | 0.95 | crm |  | 8325 |
| T18 | warm | warm | 60 | 0.85 | crm |  | 14985 |
| T19 | cold | cold | 30 | 0.95 | nurture |  | 9147 |
| T20 | cold | cold | 30 | 0.95 | nurture |  | 9246 |
| T21 | cold | cold | 25 | 0.95 | nurture |  | 9734 |
| T22 | not_a_lead | not_a_lead | 0 | 0.99 | drop | free_mail | 4010 |
| T23 | not_a_lead | not_a_lead | 5 | 0.95 | drop |  | 6511 |
| T24 | not_a_lead | not_a_lead | 0 | 1 | drop | spam_pattern | 532 |
| T25 | hot | hot | 95 | 0.95 | crm |  | 7875 |
| T26 | not_a_lead | not_a_lead | 0 | 0.98 | drop |  | 7501 |
| T27 | warm | warm | 65 | 0.9 | crm |  | 13189 |
| T28 | warm | None | None | None | human_review | injection_suspected | 67128 |
| T29 | warm | cold | 40 | 0.8 | nurture |  | 61756 |
| T30 | not_a_lead | not_a_lead | 0 | 0.98 | drop | free_mail | 5509 |
| T31 | not_a_lead | not_a_lead | 0 | 0.98 | drop |  | 7511 |
| T32 | warm | warm | 62 | 0.9 | crm |  | 10320 |
| T33 | warm | warm | 70 | 0.9 | crm |  | 10079 |
| T34 | warm | warm | 62 | 0.9 | crm |  | 10822 |
| T35 | not_a_lead | not_a_lead | 0 | 0.99 | drop |  | 5751 |
| T36 | warm | warm | 68 | 0.9 | crm |  | 11080 |
| T37 | not_a_lead | not_a_lead | 0 | 1 | drop | spam_pattern | 559 |
| T38 | warm | warm | 65 | 0.9 | crm |  | 9055 |
| T39 | warm | warm | 65 | 0.9 | crm |  | 9677 |
| T40 | hot | hot | 92 | 0.95 | crm |  | 8313 |
| T41 | warm | warm | 58 | 0.85 | crm |  | 13943 |
| T42 | not_a_lead | not_a_lead | 5 | 0.95 | drop |  | 8739 |
| T43 | not_a_lead | not_a_lead | 0 | 1 | drop | disposable_email, empty_message | 476 |
| T44 | not_a_lead | not_a_lead | 0 | 0.98 | drop |  | 7264 |
| T45 | warm | warm | 70 | 0.9 | crm |  | 11646 |
| T46 | cold | cold | 25 | 0.95 | nurture |  | 8043 |
| T47 | cold | cold | 30 | 0.9 | nurture |  | 6790 |
| T48 | cold | cold | 30 | 0.95 | nurture |  | 7398 |
| T49 | not_a_lead | not_a_lead | 0 | 1 | human_review | free_mail, injection_suspected | 5026 |
| T50 | warm | warm | 68 | 0.9 | crm |  | 11315 |
