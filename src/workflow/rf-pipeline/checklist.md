# Integrity Gate Checklist

Used by `agents/integrity_agent.md` during Stage 8.

## Pre-Gate Checklist (run before checks)

- [ ] `_rf/research-context.md` exists and is complete
- [ ] `_rf-output/literature/paper-list.md` exists with verification report
- [ ] `_rf-output/literature/synthesis.md` exists
- [ ] `_rf-output/thesis/structure.md` exists
- [ ] At least one section draft exists in `_rf-output/thesis/`
- [ ] `_rf-output/citations/references.md` exists

If any pre-gate item is missing → FAIL immediately with: "Gate cannot run — [item] is missing. Complete Stage [N] first."

## Check 1 — Hallucination Scan

- [ ] All `[SUSPECTED_HALLUCINATION]` papers identified from verification report
- [ ] Cross-reference against document's reference list complete
- [ ] All `[SUSPECTED_HALLUCINATION]` papers cited in document flagged as CRITICAL
- [ ] All `[UNVERIFIED]` papers cited in document flagged as MAJOR

## Check 2 — Claim-Source Match

- [ ] All direct factual claims with citations reviewed
- [ ] `[MISATTRIBUTED]` claims identified
- [ ] `[UNVERIFIED_CLAIM]` items listed for user review

## Check 3 — Style Compliance

- [ ] All in-text citations checked against project citation style
- [ ] Reference list entries format verified
- [ ] Style inconsistencies catalogued

## Check 4 — Scope Compliance

- [ ] Declared scope extracted from research-context.md
- [ ] All major sections scanned for out-of-scope content
- [ ] Out-of-scope content flagged with location

## Check 5 — Completeness

- [ ] Required sections from structure.md listed
- [ ] Each required section verified: exists / non-empty / has citations
- [ ] Missing or stub sections identified

## Gate Outcome

- [ ] CRITICAL issues count: [N]
- [ ] MAJOR issues count: [N]
- [ ] MINOR issues count: [N]
- [ ] Gate decision: [ ] PASS  [ ] FAIL
- [ ] User acknowledgment recorded (if overrides applied)
