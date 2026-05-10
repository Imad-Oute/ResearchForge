# Citation Check Checklist

## Pre-Audit
- [ ] Document draft provided (at least one section)
- [ ] `_rf-output/citations/references.md` exists

## Audit Items

- [ ] All in-text citations extracted (pattern: author-date OR numbered per style)
- [ ] All reference list entries extracted
- [ ] Type A (orphan citations) checked — every in-text citation matched to a reference
- [ ] Type B (uncited references) checked — every reference cited at least once
- [ ] Type C (name mismatches) checked — author names consistent
- [ ] Type D (year mismatches) checked — years consistent
- [ ] Type E (style violations) checked — format matches project citation style
- [ ] Type F (duplicates) checked — no same source under two keys
- [ ] `[CITATION NEEDED]` placeholders searched — must be 0 remaining

## Gate Decision

| Outcome | Condition |
|---------|-----------|
| **PASS** | Zero Type A; Type B–D ≤ 3 and acknowledged by user |
| **FAIL** | Any Type A (orphan) / Any unresolved `[CITATION NEEDED]` |

Critical issues (Type A, `[CITATION NEEDED]`) block the pipeline integrity gate.
