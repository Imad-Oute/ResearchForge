---
name: rf-thesis-section
description: Write or expand a specific chapter or section of a thesis, PFE, or research paper. Takes the thesis structure as input and produces a full draft of the named section in academic prose, in the correct language, with appropriate citations. Trigger phrases: "write chapter 3", "draft the methodology section", "expand section 2.1", "write my introduction", "help me write this section", "/rf-thesis-section".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: thesis-builder
---

# Section Writer

Write a full draft of a specific thesis chapter or section. This is where research becomes written academic text.

## Before You Begin

Load:
- `_rf/research-context.md` — topic, type, language, citation style
- `_rf-output/thesis/structure.md` — the full document outline
- Relevant `_rf-output/literature/` and `_rf-output/doc-analysis/` artifacts for the section being written

## Step 1 — Section Selection

Ask: "Which chapter or section would you like to write?"

If the structure file exists, list all chapters and let the user pick. If not, ask them to describe what they need written.

Also ask:
- "Are you writing from scratch, or do you have notes/an outline to expand from?" (If they have notes, ask them to share)
- "What is the target length for this section?" (from the page budget, or ask)
- "Any specific points that MUST be in this section?"

## Step 2 — Section-Specific Guidance

Apply the appropriate writing approach based on which section is being written:

### Introduction (Chapter 1)
Write in this order:
1. **Opening hook** — a striking fact, statistic, or real-world problem that motivates the research (2–3 sentences)
2. **Context** — background on the domain; what the reader needs to know
3. **Problem statement** — precise statement of what problem this research addresses
4. **Research gap** — what existing work has not addressed (reference gap analysis if available)
5. **Objectives** — 3–5 specific, numbered research objectives or research questions
6. **Scope and limitations** — what this work covers and explicitly doesn't cover
7. **Contributions** — what original contribution this work makes
8. **Document structure** — "This thesis is organized as follows: Chapter 2 presents…"

Do NOT: start with "In this chapter we will…" — start with the hook directly.

### Literature Review (Chapter 2)
Use `_rf-output/literature/synthesis.md` if it exists — don't re-synthesize from scratch.
If synthesis doesn't exist, ask the user to run `/rf-lit-synthesize` first.
Add an opening paragraph that frames the review and a closing paragraph that bridges to the gap.

### Methodology (Chapter 3)
Structure:
1. Research design (justify the choice of method)
2. Research questions / hypotheses (restate from Chapter 1)
3. Data sources or study context
4. Data collection procedure (step-by-step, reproducible)
5. Analysis approach
6. Validity, reliability, or evaluation criteria
7. Ethical considerations (if applicable)

Write as if a reader could replicate your work from this section alone.

### Results (Chapter 4)
- Present results objectively — no interpretation yet (that's Discussion)
- Structure results to directly answer each research objective/question
- Use tables and figures where appropriate (describe them precisely even if not yet rendered)
- Report quantitative results with appropriate precision and units
- Report qualitative results with representative examples

### Discussion (Chapter 5)
- Interpret each result in relation to the research questions
- Compare to existing literature: "This finding aligns with / contrasts with [Author, Year]"
- Explain unexpected results
- State implications: theoretical, practical, or both
- Acknowledge limitations honestly

### Conclusion (Chapter 6)
Structure:
1. **Summary** — brief recap of what was done (1 paragraph per chapter)
2. **Key findings** — numbered list of the main conclusions
3. **Contributions** — restate the original contributions clearly
4. **Limitations** — honest statement of what this work cannot claim
5. **Future work** — 3–5 specific, concrete directions for future research (not vague)

Never introduce new findings or citations in the conclusion.

### Abstract
Write after all other sections are complete. Format:
- 150–300 words (check institutional requirements)
- One paragraph (or structured: background, objective, method, results, conclusion)
- No citations
- In the document's primary language; mirror in secondary language if required (e.g., FR + EN for Algerian PFE)

## Step 3 — Language and Tone

Write in the language specified in research-context.md:
- **English:** formal academic prose, third person, passive voice acceptable but not mandatory, hedging language ("suggests", "indicates", "appears to")
- **French:** style académique formel, troisième personne, éviter le jargon anglais sauf termes techniques établis
- **Mixed:** write the section in the primary language; if the user requests, provide a translation or bilingual version

Tone rules that apply in all languages:
- No colloquialisms or informal language
- No first-person singular ("I think", "je pense") — use "this study", "the present research", "cette étude"
- Hedging for results and claims; confidence for methodology descriptions
- Short paragraphs: 3–6 sentences each
- Every claim needs a citation or is derived from the research itself

## Step 4 — Collaborative Iteration

After writing an initial draft of the section:
1. Share the draft with the user
2. Ask: "What would you like to adjust? (tone, depth, specific points to add or remove, length)"
3. Revise based on feedback
4. Repeat until the user is satisfied

Mark the section as a draft, not a final — all sections go through `rf-thesis-review` before submission.

## Output

Save `_rf-output/thesis/{date}_{run}_{section-name}_draft.md`:

```markdown
# [Chapter N] — [Section Title]
**Status:** Draft
**Word count:** ~[N]
**Language:** [language]
**Last updated:** [date]

---

[Full section text in academic prose]

---

## Citations used in this section
[List of in-text citations for easy cross-reference with rf-cite-check]

## Writing notes
[Any assumptions made, things to verify, or items flagged for the user]
```

After saving, recommend: "Run `/rf-thesis-review` to get a critical review of this section, or `/rf-thesis-section` again to draft the next section."
