# Step 03 — Report and Save

Apply the checklist gate decision. Save `_rf-output/citations/{date}_{run}_citation-check-report.md`.

Display summary:
```
Citation Audit Complete

  Critical (Type A):    [N] orphan citations — MUST FIX
  Major (Type B–D):     [N] issues
  Minor (Type E–F):     [N] style violations
  [CITATION NEEDED]:    [N] remaining

Gate: [PASS / FAIL]
```

If FAIL: "Fix the [N] critical issues before running the pipeline integrity gate. Use `/rf-cite-generate` to add missing references."
If PASS: "Citations clear. Proceed to `/rf-thesis-review` or the pipeline integrity gate."
