# Step 03 — Score and Tier

`bibliography_agent` takes the candidate list and:

1. Scores each paper relevance 1–5 against the research question
2. Assigns tier (1/2/3) per the scoring rules
3. Applies flags: `seminal`, `recent`, `survey`, `contested`, `preprint`
4. Deduplicates (same DOI or ≥90% title match)
5. Asks user: "Which sections/topics are highest priority?" — marks relevant papers `[priority]`

Output: scored, tiered, deduplicated paper list passed to step-04.
