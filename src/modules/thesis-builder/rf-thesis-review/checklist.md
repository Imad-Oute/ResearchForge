# Review Gate Checklist

Used by the Academic Reviewer to determine the section rating.

## Argument Quality (checked by argument_reviewer_agent)

- [ ] Every factual claim has a citation or is derived from the study's own results
- [ ] No claim is overstated beyond what the evidence supports
- [ ] No circular reasoning (conclusion assumed in premise)
- [ ] Significant counter-arguments are acknowledged or addressed
- [ ] The section's central argument is explicitly stated (not just implied)

## Academic Tone (checked by tone_reviewer_agent)

- [ ] No first-person singular ("I", "je") — except where explicitly allowed by institution
- [ ] No colloquialisms ("a lot", "very", "things", "stuff", "beaucoup de")
- [ ] Hedging language present on all claim statements
- [ ] No "obviously", "clearly", "it is evident" without evidence
- [ ] No emotional or subjective language unless discussing user studies
- [ ] Sentence length varied — no more than 5 consecutive sentences of the same length

## Language (checked by tone_reviewer_agent)

- [ ] Consistent tense throughout (present for established facts; past for describing study procedures)
- [ ] Acronyms defined at first use
- [ ] Technical terms defined at first use
- [ ] No ambiguous pronouns ("it", "this", "they") without clear referents

## Citation Compliance (checked by argument_reviewer_agent)

- [ ] No `[CITATION NEEDED]` placeholders remaining
- [ ] No bare URLs in prose
- [ ] No "[see above]" or "[see Chapter N]" substituting for a real citation
- [ ] Citations match the project's style (from research-context.md)

## Structure and Flow (checked by structure_reviewer_agent)

- [ ] Section opens with a clear topic/purpose statement (not "In this section, we will…")
- [ ] Each paragraph has a clear topic sentence
- [ ] Paragraphs follow a logical sequence — no non-sequitur jumps
- [ ] Transitions between sub-sections are explicit
- [ ] Section closes with a summary or bridge to the next section

## Section-Type Specific

### Introduction
- [ ] Hook is concrete and specific (statistic, case, contrast) — not a rhetorical question
- [ ] Research objectives are numbered and specific
- [ ] Scope and limitations are explicit

### Methodology
- [ ] Replication criterion: a competent researcher could reproduce the study from this section alone
- [ ] Research design choice is justified (not just described)
- [ ] Validity/reliability/evaluation criteria are addressed

### Results
- [ ] No interpretation in Results (that goes in Discussion)
- [ ] Every result is organized by research question
- [ ] Quantitative values include units and precision

### Discussion
- [ ] Every result is interpreted relative to a research question
- [ ] At least one comparison to prior literature per major finding
- [ ] Limitations are honest, not minimized

### Conclusion
- [ ] No new citations introduced
- [ ] Future work items are specific (not vague)
- [ ] Contributions are clearly distinguished from prior work

## Rating Decision

Count issues by severity:

| Rating | Condition |
|--------|-----------|
| **Ready to submit** | Zero checklist failures |
| **Minor revisions** | 1–3 minor issues only |
| **Major revisions** | Any argument/citation issue OR 4+ minor issues |
| **Rewrite required** | Fundamental argument flaw, pervasive tone issues, or missing required content |

**Gate rule:** "Rewrite required" sections block pipeline advancement until re-reviewed and re-rated.
