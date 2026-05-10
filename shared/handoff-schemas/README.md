# Handoff Schemas — Cross-Skill Data Contracts

Defines the exact structure of every artifact passed between ResearchForge skills and agents.
All agents that produce or consume these artifacts MUST conform to these schemas.
Consuming agents validate input and request re-generation if required fields are missing.

**Convention:** Missing required fields trigger a `HANDOFF_INCOMPLETE` state — the receiving agent must halt and report the missing fields before proceeding.

---

## Schema Index

| Schema | Producer | Consumer |
|--------|----------|---------|
| [01 — Research Context](01-research-context.md) | `rf-init` | all skills |
| [02 — Ingest Report](02-ingest-report.md) | `rf-doc-ingest` | `rf-doc-summarize`, `rf-doc-extract` |
| [03 — Document Summary](03-document-summary.md) | `rf-doc-summarize` | `rf-lit-synthesize`, `rf-thesis-section` |
| [04 — Paper List](04-paper-list.md) | `rf-lit-scout` | `rf-lit-synthesize`, `rf-lit-gap` |
| [05 — Literature Synthesis](05-literature-synthesis.md) | `rf-lit-synthesize` | `rf-lit-gap`, `rf-thesis-section` |
| [06 — Gap Analysis](06-gap-analysis.md) | `rf-lit-gap` | `rf-thesis-structure`, `rf-thesis-section` |
| [07 — Thesis Structure](07-thesis-structure.md) | `rf-thesis-structure` | `rf-thesis-section` |
| [08 — Section Draft](08-section-draft.md) | `rf-thesis-section` | `rf-thesis-review`, `rf-cite-check` |
| [09 — Reference List](09-reference-list.md) | `rf-cite-generate` | `rf-cite-format`, `rf-cite-check` |
| [10 — Pipeline State](10-pipeline-state.md) | `rf-pipeline` | `rf-pipeline` (self — checkpoint resume) |
