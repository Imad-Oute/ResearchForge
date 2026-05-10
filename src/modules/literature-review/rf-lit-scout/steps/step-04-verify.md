# Step 04 — Source Verification

`source_verification_agent` runs verification on the scored list.

For all papers:
- Level 1 existence check (DOI format, author conventions, venue reality, year plausibility)

For Tier 1 papers specifically:
- If a full text or summary is available (from `rf-doc-ingest`): Level 2 claim accuracy check

Flags applied:
- `[VERIFIED]` — passed Level 1
- `[UNVERIFIED]` — Level 1 inconclusive
- `[SUSPECTED_HALLUCINATION]` — strong hallucination signal
- `[PREPRINT]` — not peer-reviewed

Output: verification report appended to the paper list.
