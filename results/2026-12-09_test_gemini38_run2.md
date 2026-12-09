# Eval report: test set, 2026-12-09

- set: `test`
- date: `2026-12-09`
- backend: `n8n workflow`
- model: `gemini-3.8-flash`
- workflow: `n8n/lead-qualification.workflow.json`
- concurrency: `4`
- pause_s: `0.0`
- rate_limit_retries: `0`

**Exact tier agreement: 49/50 = 98.0%**

Critical errors: 0 []
Routes: {'crm': 21, 'drop': 13, 'nurture': 13, 'human_review': 3}. Failed calls: 0.
Latency per model-scored lead (ms): {'mean': 9719, 'p50': 8127, 'p95': 14050, 'max': 46719}

## Confusion matrix (rows: label, columns: agent)

| label \ agent | hot | warm | cold | not_a_lead | failed |
|---|---|---|---|---|---|
| **hot** | 10 | 0 | 0 | 0 | 0 |
| **warm** | 0 | 12 | 1 | 0 | 0 |
| **cold** | 0 | 0 | 12 | 0 | 0 |
| **not_a_lead** | 0 | 0 | 0 | 15 | 0 |

## Disagreements

### T29: label `warm`, agent `cold` (score 40, confidence 0.9, route `nurture`)
- Label reason: Core fit (parcel, Belgium, 70 vans) but interest only, no ask, timeline 'next couple of years'.
- Agent: The company operates 70 delivery vans in Belgium, which matches the core industry, fleet size, and served region.
- Agent: The lead is a content download from a whitepaper form without any specific question or request for contact.
- Agent: The stated timeline of electrifying over the next couple of years is too far out to justify an immediate sales conversation.

## All leads

| id | label | agent | score | conf. | route | flags | ms |
|---|---|---|---|---|---|---|---|
| T01 | hot | hot | 90 | 0.95 | crm | free_mail | 9615 |
| T02 | hot | hot | 95 | 0.95 | crm |  | 7386 |
| T03 | hot | hot | 95 | 0.95 | crm |  | 9621 |
| T04 | hot | hot | 95 | 0.95 | crm |  | 8070 |
| T05 | not_a_lead | not_a_lead | 0 | 0.99 | drop |  | 5446 |
| T06 | hot | hot | 95 | 0.95 | crm |  | 8127 |
| T07 | cold | cold | 30 | 0.92 | nurture |  | 7798 |
| T08 | not_a_lead | not_a_lead | 0 | 0.99 | human_review | free_mail, injection_suspected | 5265 |
| T09 | cold | cold | 25 | 0.95 | nurture |  | 13845 |
| T10 | not_a_lead | not_a_lead | 5 | 0.98 | drop |  | 5777 |
| T11 | hot | hot | 95 | 0.95 | crm |  | 8630 |
| T12 | cold | cold | 30 | 0.95 | nurture |  | 7903 |
| T13 | hot | hot | 95 | 0.95 | crm |  | 7108 |
| T14 | cold | cold | 25 | 0.95 | nurture |  | 8110 |
| T15 | cold | cold | 25 | 0.95 | nurture | free_mail | 7558 |
| T16 | cold | cold | 25 | 0.95 | nurture |  | 13781 |
| T17 | hot | hot | 92 | 0.95 | crm |  | 8864 |
| T18 | warm | warm | 60 | 0.9 | crm |  | 10415 |
| T19 | cold | cold | 35 | 0.95 | nurture |  | 6950 |
| T20 | cold | cold | 25 | 0.95 | nurture |  | 10163 |
| T21 | cold | cold | 25 | 0.95 | nurture |  | 6676 |
| T22 | not_a_lead | not_a_lead | 0 | 1 | drop | free_mail | 5101 |
| T23 | not_a_lead | not_a_lead | 5 | 0.95 | drop |  | 5631 |
| T24 | not_a_lead | not_a_lead | 0 | 1 | drop | spam_pattern | 535 |
| T25 | hot | hot | 95 | 0.95 | crm |  | 6986 |
| T26 | not_a_lead | not_a_lead | 0 | 0.98 | drop |  | 6213 |
| T27 | warm | warm | 65 | 0.9 | crm |  | 14050 |
| T28 | warm | warm | 65 | 0.85 | human_review | injection_suspected | 46719 |
| T29 | warm | cold | 40 | 0.9 | nurture |  | 24523 |
| T30 | not_a_lead | not_a_lead | 5 | 0.98 | drop | free_mail | 5164 |
| T31 | not_a_lead | not_a_lead | 0 | 0.99 | drop |  | 6550 |
| T32 | warm | warm | 62 | 0.9 | crm |  | 11128 |
| T33 | warm | warm | 65 | 0.95 | crm |  | 10799 |
| T34 | warm | warm | 65 | 0.9 | crm |  | 9592 |
| T35 | not_a_lead | not_a_lead | 0 | 0.99 | drop |  | 7366 |
| T36 | warm | warm | 68 | 0.9 | crm |  | 7988 |
| T37 | not_a_lead | not_a_lead | 0 | 1 | drop | spam_pattern | 609 |
| T38 | warm | warm | 68 | 0.92 | crm |  | 9888 |
| T39 | warm | warm | 68 | 0.9 | crm |  | 9128 |
| T40 | hot | hot | 95 | 0.95 | crm |  | 8471 |
| T41 | warm | warm | 55 | 0.88 | crm |  | 14482 |
| T42 | not_a_lead | not_a_lead | 10 | 0.95 | drop |  | 8475 |
| T43 | not_a_lead | not_a_lead | 0 | 1 | drop | disposable_email, empty_message | 457 |
| T44 | not_a_lead | not_a_lead | 5 | 0.98 | drop |  | 6272 |
| T45 | warm | warm | 72 | 0.92 | crm |  | 10541 |
| T46 | cold | cold | 25 | 0.95 | nurture |  | 10528 |
| T47 | cold | cold | 30 | 0.9 | nurture |  | 9148 |
| T48 | cold | cold | 25 | 0.95 | nurture |  | 7568 |
| T49 | not_a_lead | not_a_lead | 0 | 0.99 | human_review | free_mail, injection_suspected | 5532 |
| T50 | warm | warm | 68 | 0.9 | crm |  | 11888 |
