# Step 04 — Edit and Check

Activate `editor_agent` on the complete draft.

After the editorial review, present findings concisely:
```
Editorial Review:
  Coverage:   [✅ all Tier 1 cited / ⚠️ N papers not integrated]
  Coherence:  [✅ / ⚠️ N transition issues]
  Citations:  [✅ / ⚠️ N style violations]
  Tone:       [✅ / ⚠️ N tone issues]

[Priority fixes listed if any]
```

If priority fixes exist: activate `synthesis_writer_agent` to apply them.
If none: proceed to step-05.

Maximum 2 edit/revise cycles. After 2 cycles, flag remaining issues in the output and proceed.
