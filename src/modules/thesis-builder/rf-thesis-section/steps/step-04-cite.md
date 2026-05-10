# Step 04 — Cite

Activate `citation_agent` on the draft from step-03.

After citation injection, show the summary:
"Citations injected: [N]. Placeholders remaining: [N]."

For each `[CITATION NEEDED]` placeholder, offer:
"I need a source for: '[claim]'. Do you have a reference for this? (provide DOI/title or remove the claim)"

Resolve all placeholders before saving. If the user cannot provide a source for a claim: either soften the claim to not require citation, or remove it.
