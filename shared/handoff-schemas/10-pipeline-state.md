# Schema 10 — Pipeline State

**Producer:** `rf-pipeline` (written at each checkpoint)
**Consumer:** `rf-pipeline` (read on resume)
**File path:** `_rf/pipeline-state.md`

---

## Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `pipeline_id` | string | Unique run ID: `{date}_{run}` |
| `mode` | enum | `full` / `pfe` |
| `current_stage` | integer | Last completed stage (0–8) |
| `status` | enum | `in_progress` / `checkpoint` / `complete` / `failed` |
| `started_at` | datetime | ISO 8601 |

## Stage Map

| Stage | Skill | Description |
|-------|-------|-------------|
| 0 | `rf-init` | Research context initialized |
| 1 | `rf-doc-ingest` | Documents loaded and chunked |
| 2 | `rf-lit-scout` | Paper list built |
| 3 | `rf-lit-synthesize` | Literature review written |
| 4 | `rf-lit-gap` | Research gaps identified |
| 5 | `rf-thesis-structure` | Document structure approved |
| 6 | `rf-thesis-section` | Sections drafted |
| 7 | `rf-cite-check` | Citations validated |
| 8 | `rf-thesis-review` | Final review complete |

## Checkpoint Record (per completed stage)

```markdown
### Stage N — [Skill Name]
- **Completed at:** [datetime]
- **Artifacts produced:** [list of file paths]
- **User decision:** [what the user confirmed or chose]
- **Notes:** [any flags or issues]
```

## Canonical Format

```markdown
# Pipeline State

## Run
- **ID:** 2026-05-10_001
- **Mode:** pfe
- **Started:** 2026-05-10T10:00:00Z
- **Status:** checkpoint

## Completed Stages
### Stage 0 — rf-init ✅
...

## Current Stage
**Stage 3 — rf-lit-synthesize** — awaiting user confirmation

## Artifacts Index
| Artifact | Path | Schema |
|----------|------|--------|
| research-context | _rf/research-context.md | Schema 01 |
| paper-list | _rf-output/literature/... | Schema 04 |
```
