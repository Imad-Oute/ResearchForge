# Pipeline Entry — Resume Mode

Load `_rf/pipeline-state.md`. If it doesn't exist, tell the user there is no saved pipeline to resume and offer to start fresh.

If found, read:
- `current_stage` — last completed stage number
- `status` — must be `paused` or `checkpoint`
- Artifact inventory — verify each listed artifact still exists at its recorded path

Report the current state:

```
ResearchForge Pipeline — Resuming

Last checkpoint: Stage [N] — [Stage Name]
Completed: [list of completed stages with ✅]
Next step:  Stage [N+1] — [Stage Name]

Artifacts verified: [N] / [N total] found
[If any artifact missing: ⚠️ [artifact name] not found at [path] — may need to re-run Stage N]

Continue from Stage [N+1]? (yes / show details / restart from stage N)
```

After user confirms, invoke `steps/step-0[N+1]-*.md` to continue.

If any required artifact is missing, do not advance to the next stage that depends on it. Offer to re-run the stage that should have produced it.
