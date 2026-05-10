# Step 01 — Load Inputs

Load from `_rf/research-context.md`:
- `topic`, `domain`, `language`, `citation_style`

Load from `_rf-output/literature/paper-list.md`:
- Full paper list (all tiers)
- Verification report (flag any `[SUSPECTED_HALLUCINATION]` papers — exclude them from synthesis unless user confirms)

Load any available document summaries from `_rf-output/doc-analysis/` — these provide richer content for papers the user has ingested.

Check for existing synthesis: if `_rf-output/literature/synthesis.md` exists, ask:
- **Revise** — rewrite using the current paper list
- **Extend** — add new papers to the existing synthesis
- **Start fresh** — archive and begin clean

If no paper list exists: halt. "Run `/rf-lit-scout` first to build your paper list."

Confirm with user: "I'll synthesize [N] papers into a literature review organized [by theme / chronologically / by methodology]. Ready to start?"
