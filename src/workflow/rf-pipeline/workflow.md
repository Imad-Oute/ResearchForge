# rf-pipeline — Workflow Documentation

Engineering reference. Not read by Claude during execution.

## Pipeline Flow

```
User invocation
      │
      ├── "PFE" / French → prompts/pfe.md
      ├── "resume"       → prompts/resume.md
      └── default        → prompts/full.md
           │
     Step 1: rf-init ──────────────────── [CHECKPOINT 1] ✅ context confirmed
           │
     Step 2: rf-doc-ingest ─────────────  [CHECKPOINT 2] ✅ documents loaded
           │                              (optional — skip if no documents)
     Step 3: rf-lit-scout ──────────────  [CHECKPOINT 3] ✅ paper list confirmed
           │
     Step 4: rf-lit-synthesize ─────────  [CHECKPOINT 4] ✅ synthesis approved
           │
     Step 5: rf-lit-gap ────────────────  [CHECKPOINT 5] ✅ gap + contribution confirmed
           │
     Step 6: rf-thesis-structure ───────  [CHECKPOINT 6] ✅ structure approved
           │
     Step 7: rf-thesis-section ─────────  [CHECKPOINT 7] ✅ all sections drafted
           │  (loops — one section at a time, rf-thesis-review after each)
     Step 8: Integrity Gate ────────────  [CHECKPOINT 8] ✅ citations valid, no hallucinations
           │
     Output: Process Record + Final document
```

## Checkpoint Contract

Every checkpoint must:
1. Show the artifact produced (path + preview)
2. State what was accomplished
3. List what comes next
4. Ask: "Confirm to continue, or type PAUSE to save state"

## Stage Skip Rules

| Stage | Skippable? | Condition |
|-------|-----------|-----------|
| Stage 1 (init) | NO | Always required |
| Stage 2 (doc ingest) | YES | If user has no existing documents |
| Stage 3 (lit scout) | YES | If user provides a pre-built paper list |
| Stage 4 (synthesis) | NO | Core literature review step |
| Stage 5 (gap analysis) | NO | Justifies the research |
| Stage 6 (structure) | NO | Required before writing |
| Stage 7 (writing) | NO | The deliverable |
| Stage 8 (integrity gate) | NO | Mandatory pre-submission check |

## State Machine

States: `not_started` → `stage_N_running` → `checkpoint_N` → `stage_N+1_running` → ... → `complete`

On PAUSE: write state = `paused_at_stage_N`, record artifact inventory, output resume command.
On resume: read `_rf/pipeline-state.md`, restore from last checkpoint, continue from next step.
