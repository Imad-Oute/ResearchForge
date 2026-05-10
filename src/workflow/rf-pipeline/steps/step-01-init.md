# Step 01 — Research Setup

**Skill invoked:** `rf-init`
**Output required:** `_rf/research-context.md` (Schema 01)
**Skippable:** NO

## Execution

Invoke `rf-init` in `create` mode. Follow its full step sequence.

## Checkpoint 1

Once `_rf/research-context.md` is produced, display a summary:

```
✅ Stage 1 Complete — Research Context

  Type:     [type]
  Topic:    [first sentence of topic]
  Language: [language]
  Style:    [citation_style]
  Deadline: [deadline or TBD]

Artifact: _rf/research-context.md

─────────────────────────────────────────
Next: Stage 2 — Document Analysis

Do you have existing documents (PDFs, papers, reports) to load?
  yes → continue to Stage 2
  no  → skip Stage 2, go directly to Stage 3 (Literature Scout)
```

Write to `_rf/pipeline-state.md`:
```
current_stage: 1
status: checkpoint
stage_1_completed_at: [datetime]
stage_1_artifact: _rf/research-context.md
stage_2_skip: [true/false based on user answer]
```
