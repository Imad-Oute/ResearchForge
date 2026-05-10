---
name: rf-lit-scout
description: Build a curated list of relevant papers for a literature review — by research topic, keywords, seminal works, or a seed paper. Outputs a structured paper list with relevance scores, citation counts, and reading priority. Trigger phrases: "find papers on my topic", "search for related work", "build my literature list", "what papers should I read", "find references", "/rf-lit-scout".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: literature-review
---

# Literature Scout

Build a targeted, curated list of papers for the user's literature review. The output is a structured paper list that feeds directly into `rf-lit-synthesize` and `rf-lit-gap`.

## Before You Begin

Load `_rf/research-context.md`. The research topic, domain, and type determine the search strategy. If it doesn't exist, ask the user to run `/rf-init`.

Check `_rf-output/literature/` for an existing paper list — if one exists, ask:
1. **Extend** — add more papers to the existing list
2. **Rebuild** — start a fresh search
3. **Review** — just show the existing list

## Step 1 — Search Strategy

Ask the user: "How would you like to find papers?"

Options:
1. **Keyword search** — user provides keywords; you generate a structured search query
2. **Seed paper** — user has one known paper; you find papers that cite it and papers it cites
3. **Seminal works first** — identify the founding/most-cited papers in the field, then branch
4. **Specific sources** — user wants to search ArXiv, PubMed, Google Scholar, Semantic Scholar, or IEEE Xplore specifically
5. **Manual list** — user pastes a list of DOIs, titles, or URLs; you profile and organize them

## Step 2 — Keyword Generation (if keyword search)

From the research topic in research-context.md, generate:
- 3–5 primary keywords (core concepts)
- 3–5 secondary keywords (related methods, domains, applications)
- 2–3 exclusion terms (to filter out irrelevant results)

Propose a Boolean search string:
```
("keyword1" OR "keyword2") AND ("keyword3" OR "keyword4") NOT "exclusion1"
```

Ask the user to validate or modify the search string before proceeding.

## Step 3 — Paper Identification

Based on the strategy chosen, identify 15–30 candidate papers. For each paper, capture:

- **Title**
- **Authors** (last name of first author + "et al." if more than 2)
- **Year**
- **Venue** (journal name, conference name, or preprint source)
- **DOI or URL** (if available)
- **Abstract** (first 2–3 sentences or key claim)
- **Citation count** (if known — rough order of magnitude is fine)
- **Availability** (open access / paywalled / preprint)

## Step 4 — Relevance Scoring

For each paper, score relevance to the user's research topic on a 1–5 scale:

- **5 — Core** — directly addresses the research question; must read
- **4 — High** — closely related method, dataset, or problem; strongly recommended
- **3 — Medium** — useful background or tangential method; read selectively
- **2 — Low** — only marginally related; skim abstract only
- **1 — Skip** — not relevant; included only for completeness

Also flag:
- `[seminal]` — highly cited foundational paper
- `[recent]` — published in the last 2 years (current state of the art)
- `[survey]` — a review or survey paper (great for orientation)
- `[contested]` — findings are disputed in the literature

## Step 5 — Reading Priority

Group papers into reading tiers:

- **Tier 1 — Read fully** (relevance 5, all seminal/survey/recent papers)
- **Tier 2 — Read selectively** (relevance 3–4, read methodology + results sections)
- **Tier 3 — Skim/archive** (relevance 1–2, abstract only)

Recommend which papers to ingest with `/rf-doc-ingest` first.

## Step 6 — Output

Save `_rf-output/literature/{date}_{run}_paper-list.md`:

```markdown
# Paper List — [Research Topic]
**Search strategy:** [keywords / seed / seminal / manual]
**Search date:** [date]
**Papers found:** [N]

## Tier 1 — Read Fully
| # | Title | Authors | Year | Venue | Relevance | Flags | DOI |
|---|-------|---------|------|-------|-----------|-------|-----|
| 1 | [title] | [author] | [year] | [venue] | 5 | [seminal] | [doi] |

## Tier 2 — Read Selectively
[Same table format]

## Tier 3 — Skim/Archive
[Same table format]

## Search Query Used
[Boolean string or description of method]

## Notes
[Anything notable: gaps in results, domain-specific databases to try, etc.]
```

After saving, recommend: "Run `/rf-lit-synthesize` to synthesize these papers into a literature review narrative."
