# Step 02 — Document Analysis

**Skills invoked:** `rf-doc-ingest` → `rf-doc-summarize`
**Output required:** ingest reports + summary reports per document
**Skippable:** YES (if user has no documents)

## Execution

If `stage_2_skip = true` in pipeline state, skip to Step 03.

Ask: "How many documents do you have to load? You can process them one at a time."

For each document:
1. Invoke `rf-doc-ingest` (full mode) → produces `_rf-output/doc-analysis/{name}_ingest-report.md`
2. Invoke `rf-doc-summarize` (full mode) → produces `_rf-output/doc-analysis/{name}_summary.md`

Offer `rf-doc-extract` only if the user needs specific data or tables pulled.

## Checkpoint 2

```
✅ Stage 2 Complete — Document Analysis

  Documents processed: [N]
  [list: doc name → ingest + summary ✅]

─────────────────────────────────────────
Next: Stage 3 — Literature Scout

I'll now help you find papers related to your research topic.
Confirm to continue.
```

Update `_rf/pipeline-state.md`:
```
current_stage: 2
stage_2_documents: [list of doc names]
stage_2_artifacts: [list of artifact paths]
```
