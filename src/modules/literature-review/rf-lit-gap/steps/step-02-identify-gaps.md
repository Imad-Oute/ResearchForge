# Step 02 — Identify Gaps

Activate `gap_analyst_agent`.

After gaps are identified, present them to the user ranked by significance:

```
Gaps identified in your literature:

  🔴 HIGH significance
  1. [Empirical gap]: [name] — [one sentence]
  2. [Methodological gap]: [name] — [one sentence]

  🟡 MEDIUM significance
  3. [Replication gap]: [name] — [one sentence]

  🟢 LOW significance
  4. [Recency gap]: [name] — [one sentence]

Which of these best describes the gap your research addresses?
(Or describe your own gap if it's different)
```

Wait for user selection before proceeding to step-03 (full mode) or outputting (quick mode).
