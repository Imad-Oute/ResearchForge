# Schema 04 — Paper List

**Producer:** `rf-lit-scout`
**Consumers:** `rf-lit-synthesize`, `rf-lit-gap`
**File path:** `_rf-output/literature/{date}_{run}_paper-list.md`

---

## Required Fields (per paper entry)

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Full paper title |
| `authors` | string | "LastName, F." format; "et al." after 2 authors |
| `year` | integer | Publication year |
| `relevance` | integer 1–5 | Relevance score (5=Core, 1=Skip) |
| `tier` | enum | `1` / `2` / `3` |

## Optional Fields (per paper entry)

| Field | Type | Description |
|-------|------|-------------|
| `venue` | string | Journal or conference name |
| `doi` | string | DOI (without URL prefix) |
| `url` | string | Direct URL if no DOI |
| `abstract` | string | First 2–3 sentences |
| `citation_count` | string | Order of magnitude: `<10` / `10–100` / `100–1k` / `>1k` |
| `availability` | enum | `open` / `paywalled` / `preprint` |
| `flags` | list[enum] | `seminal` / `recent` / `survey` / `contested` |

## Validation Rules

- Minimum 5 papers for `manual` mode; minimum 15 for `keyword`/`seed`/`seminal`
- Every Tier 1 paper must have `doi` or `url`
- `relevance` must be an integer 1–5
- `tier` must be consistent with `relevance`: tier 1 = relevance 5, tier 2 = 3–4, tier 3 = 1–2

## Canonical Format

```markdown
## Tier 1 — Read Fully
| # | Title | Authors | Year | Venue | Relevance | Flags | DOI |
|---|-------|---------|------|-------|-----------|-------|-----|
| 1 | ... | ... | ... | ... | 5 | [seminal] | 10.xxxx |
```
