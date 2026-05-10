# Step 07 — Section Writing

**Skill invoked:** `rf-thesis-section` (loops until all sections drafted)
**Also invoked after each section:** `rf-thesis-review`
**Output required:** one draft per chapter/section
**Skippable:** NO

## Execution Loop

This step loops until all chapters in the structure are drafted.

For each chapter/section:

1. Invoke `rf-thesis-section` in `write` mode for the target section
2. Show the draft to the user
3. Invoke `rf-thesis-review` in `full` mode (or `quick` if user prefers)
4. Show review findings — critical issues must be addressed before moving on
5. If revisions needed: invoke `rf-thesis-section` in `expand` mode to apply fixes
6. Checkpoint: "Section [N] complete — continue to [next section]?"

## Section Progress Tracker

Maintain a live section tracker in pipeline state:

```
sections:
  - chapter_1_introduction: pending
  - chapter_2_literature_review: complete ✅
  - chapter_3_methodology: in_progress 🔄
  - chapter_4_results: pending
  - chapter_5_discussion: pending
  - chapter_6_conclusion: pending
```

## Checkpoint 7

Once ALL sections are marked complete:

```
✅ Stage 7 Complete — Document Draft

  Sections drafted: [N] / [N]
  Total word count: ~[N] words
  Reviews completed: [N] sections reviewed

─────────────────────────────────────────
Next: Stage 8 — Integrity Gate

Final check before submission: citation audit + hallucination scan.
This stage is mandatory. Confirm to continue.
```

Update pipeline state.
