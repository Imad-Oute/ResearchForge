# Schema 01 — Research Context

**Producer:** `rf-init`
**Consumers:** ALL skills (loaded automatically via `customize.toml` persistent_facts)
**File path:** `_rf/research-context.md`

---

## Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `type` | enum | `pfe` / `master` / `phd` / `paper` / `report` |
| `topic` | string | One-paragraph description of the research question or problem |
| `domain` | string | Academic field (e.g., Computer Science, Biology) |
| `language` | enum | `en` / `fr` / `ar` / `mixed` |
| `citation_style` | enum | `apa` / `ieee` / `chicago` / `vancouver` / `harvard` / `custom` |

## Optional Fields

| Field | Type | Description |
|-------|------|-------------|
| `working_title` | string | Provisional document title |
| `institution` | string | University or journal name |
| `supervisor` | string | Supervisor or advisor name |
| `deadline` | date | Submission or defense date (ISO 8601: YYYY-MM-DD) |
| `document_format` | enum | `pdf` / `docx` / `latex` / `markdown` |
| `co_authors` | list[string] | Co-author names (for papers) |

## Canonical Format

```markdown
# Research Context

## Project
- **Type:** [pfe / master / phd / paper / report]
- **Working title:** [title or TBD]
- **Domain:** [field]
- **Topic:** [one-paragraph research question/problem description]

## Target
- **Institution/Journal:** [name]
- **Supervisor:** [name or N/A]
- **Defense/Submission date:** [YYYY-MM-DD or TBD]
- **Language:** [en / fr / ar / mixed]

## Settings
- **Citation style:** [apa / ieee / chicago / vancouver / harvard / custom]
- **Document format:** [pdf / docx / latex / markdown]

## Document Inventory
- [List of ingested documents, or "None yet"]

## Notes
[Additional context]
```

## Validation Rules

- `type` must be one of the enum values — reject free text
- `citation_style` defaults to `apa` if not specified
- `language` defaults to `en` if not specified
- `deadline` must be in the future; warn but do not block if past
- If `type = pfe`, default `language = fr` and recommend IEEE or institution-specific style
