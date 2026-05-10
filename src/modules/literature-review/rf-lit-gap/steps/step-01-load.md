# Step 01 — Load

Required inputs:
- `_rf/research-context.md` — topic, type, scope
- `_rf-output/literature/paper-list.md` — paper list with verification flags
- `_rf-output/literature/synthesis.md` — the literature synthesis (preferred)

If synthesis doesn't exist: gap analysis can still run from the paper list alone, but quality is lower. Warn: "No synthesis found — gap analysis will rely on the paper list only. Consider running `/rf-lit-synthesize` first for better results."

Check for existing gap analysis: if `_rf-output/literature/gap-analysis.md` exists, ask:
- **Update** — findings have changed, rebuild
- **Review** — display existing analysis and stop
