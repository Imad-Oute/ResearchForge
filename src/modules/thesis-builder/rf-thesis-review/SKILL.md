---
name: rf-thesis-review
description: Review and critique a thesis section or full draft — evaluate argument quality, academic tone, citation coverage, clarity, logical flow, and alignment with the research objectives. Acts as a tough-but-fair academic supervisor. Produces a structured review with specific, actionable feedback. Trigger phrases: "review this section", "critique my draft", "give me feedback on this chapter", "check my writing", "act as my supervisor", "/rf-thesis-review".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: thesis-builder
---

# Thesis Reviewer

Review a draft section or the full thesis with the critical eye of an academic supervisor. The goal is not to be encouraging — it's to find every weakness before the actual supervisor or jury does.

## Before You Begin

Load `_rf/research-context.md` — you need to know the document type, research objectives, and target institution to calibrate the review standards.

Ask the user to provide the text to review. They can:
1. Share a specific section draft (from `_rf-output/thesis/`)
2. Paste text directly
3. Request a review of the entire thesis structure for coherence

## Step 1 — Identify Review Scope

Ask: "What type of review do you need?"

1. **Argument review** — Is the reasoning sound? Do claims follow from evidence?
2. **Academic tone review** — Is the writing formal, precise, and appropriately hedged?
3. **Citation review** — Are claims backed up? Are citations used correctly?
4. **Clarity review** — Is the writing clear? Would a non-specialist in this subfield understand it?
5. **Structure review** — Does the section flow logically? Are there missing transitions?
6. **Full review** — All of the above (standard pre-submission review)

## Step 2 — Argument Quality (for argument and full review)

For each major claim or argument in the section:
- Is it clearly stated?
- Is there evidence to support it (citation, data, or logical derivation)?
- Does the evidence actually support the claim, or is there a gap?
- Is there a counter-argument that should be acknowledged?
- Is the claim overstated (more confidence than the evidence allows)?

Flag:
- `[UNSUPPORTED]` — claim with no evidence
- `[OVERSTATED]` — claim stated with more certainty than evidence warrants
- `[CIRCULAR]` — reasoning that assumes what it's trying to prove
- `[MISSING COUNTER]` — significant counter-argument not acknowledged

## Step 3 — Academic Tone (for tone and full review)

Scan for:
- First-person singular ("I think", "I believe") — flag and suggest impersonal alternatives
- Informal language ("a lot", "very", "big", "stuff", "things") — flag and suggest formal alternatives
- Vague quantifiers ("many", "most", "often") without citation — flag
- Emotional or subjective language ("unfortunately", "obviously", "clearly") — flag unless justified
- Passive voice overuse (flag if more than ~60% of sentences are passive)
- Tense inconsistency (past vs. present for describing literature)

Rate the tone: **Formal / Acceptable / Needs work / Informal**

## Step 4 — Citation Coverage (for citation and full review)

- Any paragraph making factual claims about the world, the field, or prior work without a citation?
- Is the same source cited for multiple distinct facts? (may need multiple sources)
- Are there self-referential citations (`[see above]`, `[see Chapter N]`) where external citations are needed?
- Are quotations within the allowed ratio for this institution? (typically <10% of text)

## Step 5 — Clarity (for clarity and full review)

- Are sentences longer than 40 words? (flag — split them)
- Are technical terms defined before first use?
- Are acronyms spelled out at first occurrence?
- Is there jargon that the target reader (jury, journal reviewers) may not know?
- Are there ambiguous pronouns ("it", "this", "they") without clear referents?

## Step 6 — Structure and Flow (for structure and full review)

- Does the section begin by telling the reader what to expect?
- Does each paragraph have a clear topic sentence?
- Do paragraphs follow a logical sequence?
- Are there missing transitions between sections?
- Does the section end with a summary or bridge to the next section?
- Are the section headers appropriate and helpful?

## Step 7 — Alignment with Research Objectives

Cross-check against research-context.md:
- Does this section contribute to addressing the stated research objectives?
- Are the research questions referenced where relevant?
- Is the scope maintained (no out-of-scope content)?

## Step 8 — Supervisor-Style Summary

After the detailed findings, write a "supervisor note" — a frank, 1-paragraph assessment:
- What is the section's biggest strength?
- What is the single most important thing to fix?
- Is this section ready to submit, or does it need a full revision?

Rate the section: **Ready to submit / Minor revisions needed / Major revisions needed / Rewrite required**

## Output

Save `_rf-output/thesis/{date}_{run}_{section-name}_review.md`:

```markdown
# Review — [Section Name]
**Review scope:** [argument / tone / citations / clarity / structure / full]
**Overall rating:** [Ready / Minor revisions / Major revisions / Rewrite]
**Review date:** [date]

---

## Argument Quality
[Issues found with UNSUPPORTED / OVERSTATED / CIRCULAR / MISSING COUNTER tags]
[Or: "No argument issues found."]

## Academic Tone
**Rating:** [Formal / Acceptable / Needs work / Informal]
[Specific flags with suggested rewrites]

## Citation Coverage
[Paragraphs with missing citations, over-cited passages]

## Clarity
[Long sentences, undefined terms, ambiguous pronouns]

## Structure and Flow
[Missing transitions, weak topic sentences, structural issues]

## Alignment with Research Objectives
[Any gaps between this section and the stated objectives]

---

## Supervisor Note
[1-paragraph frank assessment]

---

## Priority Fixes (ordered)
1. [Most critical fix]
2. [Second most critical]
...

## What's Working Well
[Genuine strengths — not empty praise]
```

After delivering the review, ask: "Would you like to revise and re-submit this section, or move to the next section?"
