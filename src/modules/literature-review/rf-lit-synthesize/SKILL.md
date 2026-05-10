---
name: rf-lit-synthesize
description: Synthesize a body of papers into a coherent literature review narrative — organized by theme, methodology, or chronology. Produces a ready-to-paste literature review section with in-text citations formatted to the project's citation style. Trigger phrases: "write my literature review", "synthesize these papers", "turn my paper list into a review", "build the related work section", "/rf-lit-synthesize".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: literature-review
---

# Literature Synthesis

Transform a collection of papers into a coherent, academically written literature review. The output is a draft literature review section ready to paste into a thesis or paper, with proper citations.

## Before You Begin

Load:
- `_rf/research-context.md` — for topic, citation style, document type
- `_rf-output/literature/paper-list.md` — for the paper list
- Any document summaries in `_rf-output/doc-analysis/` — for papers already analyzed

If no paper list exists, ask the user to run `/rf-lit-scout` first.

## Step 1 — Organization Strategy

Ask: "How would you like the literature review organized?"

Options:
1. **By theme** — group papers around conceptual themes or sub-topics (most common for theses)
2. **By methodology** — group papers by research method used (useful for methodology chapters)
3. **Chronologically** — trace the evolution of ideas over time (useful for historical surveys)
4. **By findings/position** — group by what the papers argue or conclude (useful for showing debates)

Ask also: "Do you have a specific section of your document this will go into?" (e.g., Chapter 2, Related Work section)

## Step 2 — Theme Identification (if by theme)

From the paper list and summaries, identify 3–6 thematic clusters. For each cluster:
- Name the theme (e.g., "Machine learning approaches", "Human factors", "Regulatory frameworks")
- List which papers belong to it
- Write one sentence summarizing what this cluster of literature argues or shows

Ask the user to validate or adjust the themes before writing.

## Step 3 — Writing the Synthesis

Write the literature review as a continuous academic prose narrative. Rules:

**Do:**
- Group and compare papers — don't just list them sequentially
- Signal agreement and disagreement: "Smith (2021) and Lee (2022) both find X, though they differ on Y"
- Show the trajectory of the field: "Early work focused on X; more recent studies have shifted toward Y"
- Always cite in the project's citation style (from research-context.md)
- Include transitions between themes

**Don't:**
- Write "Paper X says…, Paper Y says…, Paper Z says…" as a list
- Summarize each paper independently — synthesize across papers
- Overquote — paraphrase and cite
- State opinions as facts — use hedging: "suggests", "argues", "proposes", "indicates"

**Structure:**
```
[Opening paragraph: orient the reader to the topic and the organization of the review]

## Theme 1: [Name]
[Synthesis paragraph(s) with in-text citations]

## Theme 2: [Name]
[Synthesis paragraph(s)]

[… continue per theme …]

[Closing paragraph: what the literature collectively shows, what remains open — bridge to your research]
```

## Step 4 — Coverage Check

After writing, verify:
- All Tier 1 papers from the paper list are cited at least once
- No paper is cited and then never discussed substantively
- The opening and closing paragraphs frame the user's specific research gap

Flag any Tier 1 paper that couldn't be naturally integrated — note it for the user.

## Step 5 — Output

Save `_rf-output/literature/{date}_{run}_synthesis.md`:

```markdown
# Literature Review — [Research Topic]
**Organization:** [theme / methodology / chronological / findings]
**Papers cited:** [N]
**Citation style:** [from research-context.md]
**Target section:** [e.g., Chapter 2 / Related Work]

---

[Full literature review text]

---

## Reference List
[All cited papers formatted in the project's citation style]

## Coverage Notes
[Any Tier 1 papers not naturally integrated, with explanation]
```

After saving, recommend: "Run `/rf-lit-gap` to identify research gaps, or `/rf-thesis-section` to draft your next chapter using this synthesis."
