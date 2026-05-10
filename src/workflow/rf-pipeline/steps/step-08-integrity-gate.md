# Step 08 — Integrity Gate

**Skills invoked:** `rf-cite-check` + `agents/integrity_agent.md`
**Output required:** citation check report + integrity report
**Skippable:** NO — mandatory pre-submission check

## Execution

Announce:
```
🔒 Stage 8 — Integrity Gate (Mandatory)

Running 5 integrity checks across your complete document:
  [1/5] Citation audit — all in-text citations matched to reference list
  [2/5] Hallucination scan — source existence and claim accuracy check
  [3/5] Style consistency — citation format compliance
  [4/5] Scope check — no out-of-scope claims introduced in later sections
  [5/5] Completeness — all required sections present
```

Run each check:

**Check 1 — Citation Audit**
Invoke `rf-cite-check` (full mode) across all section drafts combined.

**Check 2 — Hallucination Scan**
Invoke `agents/integrity_agent.md` to review all Tier 1 papers cited in the document against the paper list's verification status. Any `[SUSPECTED_HALLUCINATION]` or `[UNVERIFIED]` paper cited in the draft must be flagged.

**Check 3 — Style Consistency**
Verify all citations are in the project's citation style. Flag any inconsistency.

**Check 4 — Scope Check**
Verify no section introduces claims, concepts, or populations outside the scope defined in `_rf/research-context.md`.

**Check 5 — Completeness**
Verify all chapters in the structure are present in the draft and no required section is empty or placeholder-only.

## Gate Result

The gate has two outcomes:

**PASS** — all 5 checks clear or minor issues only:
```
✅ Integrity Gate — PASSED

  Citation audit:     [N] issues (Critical: 0, Major: [N], Minor: [N])
  Hallucination scan: [N] papers verified, 0 suspected
  Style consistency:  [N] violations → auto-corrected
  Scope check:        PASS
  Completeness:       PASS

Minor issues to fix before submission: [list]

🎉 Your document is ready for final review and submission.
```

**FAIL** — critical issues found:
```
❌ Integrity Gate — FAILED

Critical issues found:
  [list of critical citation/hallucination/completeness issues]

These must be fixed before the gate can pass.
I'll guide you through each fix. Continue?
```

On FAIL: address each critical issue, then re-run the failed checks. Do not advance until all critical issues are resolved.

## Final Output — Process Record

Once the gate passes, produce `_rf-output/pipeline/{date}_{run}_process-record.md`:

```markdown
# Research Process Record
**Pipeline ID:** [id]
**Mode:** [full / pfe]
**Duration:** [start to end]
**Document type:** [type]

## Stages Completed
| Stage | Skill | Completed | Artifact |
|-------|-------|-----------|---------|
| 1 | rf-init | [datetime] | research-context.md |
...

## Integrity Report
[Summary of gate results]

## Document Summary
- Total chapters: [N]
- Total word count: ~[N]
- Total references: [N]
- Citation style: [style]
```

Update `_rf/pipeline-state.md` → `status: complete`.
