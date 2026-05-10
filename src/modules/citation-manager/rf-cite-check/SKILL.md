---
name: rf-cite-check
description: Validate citations in a document draft — find in-text citations without a matching reference, references not cited in the text, inconsistent citation formatting, and style violations. Produces a citation check report with all issues and fixes. Trigger phrases: "check my citations", "validate my references", "find missing citations", "are my references complete", "/rf-cite-check".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: citation-manager
---

# Citation Checker

Audit a document draft for citation completeness, consistency, and style compliance. Find every mismatch between in-text citations and the reference list.

## Before You Begin

Load:
- `_rf/research-context.md` — for citation style
- `_rf-output/citations/references.md` — the project's reference list

Ask the user to provide the document draft to check (paste the text or relevant sections).

## Step 1 — Extract In-Text Citations

Scan the document for all in-text citation patterns:

**Author-date styles (APA, Chicago, Harvard):**
- Pattern: `(Author, Year)`, `(Author & Author, Year)`, `(Author et al., Year)`
- Also catch: `Author (Year)` narrative form
- Also catch: `(Author, Year, p. N)` for page-specific citations

**Numbered styles (IEEE, Vancouver):**
- Pattern: `[N]`, `[N, N]`, `[N–N]`

Extract every unique citation found and build a list.

## Step 2 — Extract Reference List Entries

From the reference list, extract every reference key:
- Author-date: `Author (Year)` → key is `Author_Year`
- Numbered: `[N]` → key is `N`

## Step 3 — Cross-Reference Check

Compare the two lists:

**Issue type A — Orphan in-text citation:**
- An in-text citation has no matching entry in the reference list
- Example: `(Smith, 2021)` cited in text but no Smith (2021) in references
- Severity: **Critical** — must be fixed before submission

**Issue type B — Uncited reference:**
- A reference exists in the list but is never cited in the text
- Example: Jones (2019) is in the references but never appears in the body
- Severity: **Major** — remove or add a citation

**Issue type C — Name mismatch:**
- In-text says `(Smith, 2021)` but reference list has `(Smyth, 2021)` — possible typo
- Or `et al.` used differently than the style requires
- Severity: **Major** — verify and correct

**Issue type D — Year mismatch:**
- In-text says `(Smith, 2021)` but reference list shows 2022
- Severity: **Major**

**Issue type E — Style violation:**
- Inconsistent format within the document (some APA, some Chicago, some bare URLs)
- Wrong capitalization, missing DOI, wrong author format
- Severity: **Minor** — style cleanup

**Issue type F — Duplicate citations:**
- Same source cited with two different keys or numbers
- Severity: **Minor**

## Step 4 — Generate Fixes

For each issue, provide:
- The exact citation in question
- What's wrong
- The corrected form (generate the fix, don't just flag it)

## Step 5 — Self-Plagiarism / Over-Citation Check

Flag:
- Any section with 3+ consecutive paragraphs with no citations (may need citations added)
- Any sentence citing 5+ sources at once (may be overcrowded)
- Any source cited 10+ times (may indicate over-reliance on one source)

## Output

Save `_rf-output/citations/{date}_{run}_citation-check-report.md`:

```markdown
# Citation Check Report
**Document:** [name or description]
**Citation style:** [style]
**Check date:** [date]
**In-text citations found:** [N]
**Reference list entries:** [N]

---

## Critical Issues (must fix)
### A. Orphan In-Text Citations
| In-text citation | Location | Fix |
|-----------------|----------|-----|
| (Smith, 2021) | p.12, para 3 | Add reference: [generated reference] |

---

## Major Issues
### B. Uncited References
| Reference | Action |
|-----------|--------|
| Jones (2019)... | Remove from list or add citation in [suggested location] |

### C–D. Mismatches
[Table of mismatches with corrections]

---

## Minor Issues
### E. Style Violations
[List with corrections]

### F. Duplicates
[List]

---

## Summary
- Critical: [N] issues
- Major: [N] issues
- Minor: [N] issues
- ✅ OK: [N] citations validated

## Next Steps
[Prioritized list of what to fix first]
```
