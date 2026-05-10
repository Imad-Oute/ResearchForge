# ResearchForge — Mode Registry

Single source of truth for all modes across all skills. When adding or modifying modes, update this file first.

**Last updated:** v1.1.0

---

## rf-pipeline (1 orchestrator, 2 resume modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `full` | Complete research-to-document pipeline | Very High | "full pipeline", "research to thesis", "end to end" |
| `pfe` | PFE-optimized pipeline with French/Arabic support | Very High | "PFE pipeline", "pipeline mémoire", "projet fin d'études complet" |
| `resume` | Resume pipeline from a checkpoint | High | "resume pipeline", "continue from stage N" |

---

## rf-init (1 skill, 2 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `create` | research-context.md | High | "start research", "new project", "/rf-init" |
| `update` | updated research-context.md | Medium | "update my research context", "change my topic" |

---

## rf-doc-ingest (1 skill, 3 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `full` | Full ingest report + chunking plan | High | "load this document", "/rf-doc-ingest" |
| `quick` | Doc profile only (no chunking) | Low | "quick profile", "just identify this doc" |
| `batch` | Process multiple documents at once | Medium | "ingest all my PDFs", "load these documents" |

---

## rf-doc-summarize (1 skill, 3 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `full` | Executive summary + section breakdown + key arguments | High | "summarize this document", "/rf-doc-summarize" |
| `quick` | Executive summary only (200–400 words) | Low | "quick summary", "give me the gist" |
| `deep` | Full breakdown + methodology critique + quotable passages | Very High | "deep analysis", "full breakdown", "critique this paper" |

---

## rf-doc-extract (1 skill, 5 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `concepts` | Key terms and definitions | Low | "extract concepts", "find all definitions" |
| `data` | Data tables, statistics, measurements | Low | "extract data", "pull tables" |
| `methodology` | Research design, instruments, procedure | Medium | "extract methodology", "get the methods section" |
| `entities` | Named entities (authors, tools, institutions) | Low | "extract entities", "find all tools mentioned" |
| `full` | All extraction types combined | High | "extract everything", "/rf-doc-extract" |

---

## rf-lit-scout (1 skill, 4 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `keyword` | Paper list from keyword search | High | "find papers on X", "/rf-lit-scout" |
| `seed` | Paper list from seed paper (cited by / cites) | Medium | "find papers like this one", "expand from this paper" |
| `seminal` | Foundational papers + branching list | Medium | "find the seminal works", "what are the key papers" |
| `manual` | Organized list from user-provided DOIs/titles | Low | "organize these references", "I have a list of papers" |

---

## rf-lit-synthesize (1 skill, 3 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `theme` | Thematic literature review narrative | High | "synthesize by theme", "/rf-lit-synthesize" |
| `chronological` | Timeline-ordered narrative | Medium | "trace the evolution", "chronological review" |
| `methodology` | Method-grouped synthesis | Medium | "synthesize by method", "group by approach" |

---

## rf-lit-gap (1 skill, 2 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `full` | Gap taxonomy + positioning statement + contribution draft | Very High | "find research gaps", "/rf-lit-gap" |
| `quick` | Top 3 gaps only | Low | "quick gap scan", "what's missing" |

---

## rf-cite-generate (1 skill, 3 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `single` | One citation from DOI/URL/manual | Low | "cite this", "generate a reference", "/rf-cite-generate" |
| `batch` | Multiple citations at once | Medium | "cite all these", "generate references for this list" |
| `from-doc` | Extract all citations from an analyzed document | Medium | "extract all references from this paper" |

---

## rf-cite-format (1 skill, 2 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `convert` | Reference list in target style | Low | "reformat to APA", "convert to IEEE", "/rf-cite-format" |
| `clean` | Cleaned and deduplicated reference list (same style) | Low | "clean my references", "fix formatting" |

---

## rf-cite-check (1 skill, 2 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `full` | Complete citation audit report | High | "check my citations", "/rf-cite-check" |
| `quick` | Critical issues only (orphans + missing) | Low | "quick citation check", "are my references complete" |

---

## rf-thesis-structure (1 skill, 4 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `pfe` | PFE structure (French/Algerian engineering conventions) | High | "structure my PFE", "plan my PFE" |
| `master` | Master's thesis structure | High | "structure my thesis", "plan my master's" |
| `paper` | Journal/conference paper structure (IMRaD) | Medium | "structure my paper", "plan my article" |
| `custom` | User-guided custom structure | Very High | "custom structure", "/rf-thesis-structure custom" |

---

## rf-thesis-section (1 skill, 3 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `write` | Full draft of a section from scratch | High | "write chapter N", "/rf-thesis-section" |
| `expand` | Expand an existing draft or outline | Medium | "expand this section", "flesh this out" |
| `translate` | Translate a section to another language | Low | "translate this section to French", "in Arabic" |

---

## rf-thesis-review (1 skill, 4 modes)

| Mode | Output | Oversight | Trigger |
|------|--------|-----------|---------|
| `full` | Complete review (argument, tone, citations, clarity, structure) | High | "review this section", "/rf-thesis-review" |
| `argument` | Argument quality only | Medium | "check my argument", "is my reasoning sound" |
| `tone` | Academic tone and language quality | Low | "check my academic tone", "is this formal enough" |
| `supervisor` | Simulated supervisor feedback session (Socratic) | Very High | "act as my supervisor", "guide me to improve this" |

---

## Oversight Levels

| Level | Meaning |
|-------|---------|
| **Very High** | User-led dialogue, mandatory checkpoints at every stage |
| **High** | User confirms key decisions before proceeding |
| **Medium** | Structured output with targeted decision points |
| **Low** | Mechanical/template-driven, minimal human input |
