# Step 06 — Document Structure

**Skill invoked:** `rf-thesis-structure`
**Output required:** `_rf-output/thesis/{date}_{run}_structure.md` (Schema 07)
**Skippable:** NO

## Execution

Mode is determined by the research type in `_rf/research-context.md`:
- `type = pfe` → `rf-thesis-structure` pfe mode
- `type = master` → master mode
- `type = paper` → paper mode
- `type = phd` or `report` → custom mode with master as baseline

Invoke `rf-thesis-structure` in the appropriate mode.

## Checkpoint 6

```
✅ Stage 6 Complete — Document Structure

  Document type: [type]
  Chapters: [N]
  Target pages: [range]
  Writing order: [Chapter N first → Chapter N second → …]

  Artifact: _rf-output/thesis/structure.md

─────────────────────────────────────────
Next: Stage 7 — Writing

I'll now draft each chapter following the approved structure.
We go one section at a time. You review each before I continue.

Which chapter would you like to start with?
(Recommended: [recommended chapter from rf-thesis-structure output])
```

Update pipeline state.
