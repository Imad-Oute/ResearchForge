---
name: rf-lit-gap
description: Identify research gaps in a body of literature — what has not been studied, what is contested, what methodologies are missing, and where the user's research can make an original contribution. Produces a gap analysis artifact that directly justifies the user's research problem. Trigger phrases: "what are the research gaps", "where can I contribute", "what's missing in the literature", "justify my research", "/rf-lit-gap".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: literature-review
---

# Research Gap Analysis

Identify what the literature hasn't done — and map the user's research to one or more genuine gaps. This is the artifact that justifies why the research needs to exist.

## Before You Begin

Load:
- `_rf/research-context.md` — the user's research topic and type
- `_rf-output/literature/synthesis.md` — the literature synthesis
- `_rf-output/literature/paper-list.md` — the paper list

## Step 1 — Gap Taxonomy

There are several types of research gaps. Scan the literature synthesis and paper list for evidence of each:

**Type 1 — Empirical gap:** A phenomenon that hasn't been studied, or studied only in limited contexts
- Signal: "No studies have examined X in context Y"
- Signal: All studies use the same population, geography, or time period

**Type 2 — Methodological gap:** The right question has been asked but with insufficient methods
- Signal: "Most studies rely on self-reported data / small samples / cross-sectional design"
- Signal: "No longitudinal study exists" / "Quantitative approaches dominate — no qualitative work"

**Type 3 — Theoretical gap:** Existing theories don't explain a known phenomenon
- Signal: "Existing frameworks fail to account for X"
- Signal: "Theory Y was developed for context Z and hasn't been applied to W"

**Type 4 — Replication gap:** Studies haven't been replicated in different contexts
- Signal: "Studies from North America/Europe dominate — no work in developing countries"
- Signal: "Lab findings haven't been validated in real-world settings"

**Type 5 — Contradiction gap:** Studies disagree and no resolution has been published
- Signal: "Smith (2019) finds X while Lee (2021) finds the opposite — no reconciling study"

**Type 6 — Recency gap:** The field has evolved but literature hasn't caught up
- Signal: "Most studies predate a major technological shift (e.g., LLMs, COVID, new regulation)"

## Step 2 — Gap Identification

For each gap type, list specific gaps found in the literature. For each gap:
- Name it precisely (one sentence)
- Cite which papers reveal the gap (by not covering it, or by calling for future work)
- Rate its significance: **High** (affects core conclusions) / **Medium** / **Low** (niche)

Look especially for: papers that include a "limitations" section or "future work" section — these directly name gaps.

## Step 3 — User's Research Positioning

Now map the user's research to the identified gaps.

Ask: "Which of these gaps does your research address? Or are you targeting a different gap you've identified?"

Help the user articulate their contribution as:

> "While existing literature has established X (cite), it has not addressed Y [gap type] — specifically, Z has not been studied in the context of W. This research aims to fill that gap by [method/approach]."

This is the "research justification" statement. Write it with the user.

## Step 4 — Contribution Statement

Based on the gap positioning, draft a 2–3 paragraph "Research Contribution" or "Motivation" section that:
- Summarizes what is known (from literature)
- Names the specific gap
- States how this research addresses it
- Claims the original contribution

This section can be placed in the Introduction or Chapter 1 of the thesis.

## Step 5 — Output

Save `_rf-output/literature/{date}_{run}_gap-analysis.md`:

```markdown
# Gap Analysis — [Research Topic]

## Gaps Identified

### Gap 1 — [Type]: [Name]
**Description:** [precise statement of what's missing]
**Evidence:** [papers that reveal this gap]
**Significance:** [High / Medium / Low]

[Repeat for each gap]

## Research Positioning

**Primary gap addressed:** [Gap N — name]
**Positioning statement:**
> [The 1–2 sentence statement positioning the user's research]

## Research Contribution Draft
[2–3 paragraph contribution section, ready to paste into thesis introduction]

## Additional Opportunities
[Other gaps not addressed by this research — useful for "Future Work" section]
```

After saving, recommend: "Use `/rf-thesis-structure` to build your full document structure, or `/rf-thesis-section` to draft your Introduction chapter using this gap analysis."
