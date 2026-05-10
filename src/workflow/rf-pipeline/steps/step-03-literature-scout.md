# Step 03 — Literature Scout

**Skill invoked:** `rf-lit-scout`
**Output required:** `_rf-output/literature/{date}_{run}_paper-list.md` (Schema 04)
**Skippable:** YES (if user provides a pre-built paper list)

## Execution

Check if a paper list already exists in `_rf-output/literature/`. If yes, ask:
- "Use existing list" → skip to Checkpoint 3
- "Build a new list" → invoke rf-lit-scout

Ask the user which scout mode:
- keyword / seed / seminal / manual

Invoke `rf-lit-scout` in the chosen mode. The skill's agent team handles execution.

## Checkpoint 3

```
✅ Stage 3 Complete — Literature Scout

  Papers found: [N] ([N1] Tier 1, [N2] Tier 2, [N3] Tier 3)
  Search mode: [mode]
  Verification: [N verified, N unverified, N suspected]

  ⚠️ Action required: [N unverified papers need manual check]
  (Review _rf-output/literature/paper-list.md before continuing)

─────────────────────────────────────────
Next: Stage 4 — Literature Synthesis

I'll now write the literature review from these papers.
Confirm to continue (or say REVISE to adjust the paper list first).
```

Update pipeline state.
