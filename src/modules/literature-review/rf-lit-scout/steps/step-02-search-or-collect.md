# Step 02 — Search or Collect

Execute the search strategy determined by the mode prompt.

## keyword strategy
Using the Boolean search string from `research_question_agent`:
- Identify 20–30 candidate papers across the domain
- Capture all required metadata fields (title, authors, year, venue, DOI/URL, abstract excerpt)
- Note citation count order of magnitude if determinable

## seed strategy
From the seed paper provided:
- Extract its reference list → candidate papers (backward)
- List papers that cite it (if user provides; otherwise note as "forward expansion requires manual database query")
- Profile each candidate

## seminal strategy
Identify:
- Foundational works (high citation, pre-2015 for most fields)
- Recent state-of-the-art (last 3 years)
- Survey/review papers covering the domain
- Profile each candidate

## manual strategy
(Skip this step — user provided the list, go to step-03)

All strategies produce a raw candidate list passed to step-03.
