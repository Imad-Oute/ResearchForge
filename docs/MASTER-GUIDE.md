# ResearchForge — Master Guide

**The complete reference for researchers, PFE students, and master's candidates**

---

## Table of Contents

1. [What Is ResearchForge?](#1-what-is-researchforge)
2. [Core Philosophy](#2-core-philosophy)
3. [Installation](#3-installation)
4. [Project Setup — rf-init](#4-project-setup--rf-init)
5. [The Pipeline — rf-pipeline](#5-the-pipeline--rf-pipeline)
6. [Module 1 — Document Analysis](#6-module-1--document-analysis)
7. [Module 2 — Literature Review](#7-module-2--literature-review)
8. [Module 3 — Citation Manager](#8-module-3--citation-manager)
9. [Module 4 — Thesis Builder](#9-module-4--thesis-builder)
10. [Core Utilities — rf-help, rf-status](#10-core-utilities--rf-help-rf-status)
11. [Agent Teams — How They Work](#11-agent-teams--how-they-work)
12. [Modes — The Full Reference](#12-modes--the-full-reference)
13. [Workflow Recipes](#13-workflow-recipes)
14. [Gate Skills — How Blocking Works](#14-gate-skills--how-blocking-works)
15. [Multi-Language Support](#15-multi-language-support)
16. [PFE-Specific Guide](#16-pfe-specific-guide)
17. [File System Reference](#17-file-system-reference)
18. [Troubleshooting](#18-troubleshooting)
19. [Quick Reference Card](#19-quick-reference-card)

---

## 1. What Is ResearchForge?

ResearchForge is an **AI-native research assistant CLI**. It installs as slash commands into your AI development environment (Claude Code, Gemini CLI, or GitHub Copilot) and gives you a complete, structured workflow for producing academic research documents.

It is not a writing tool. It is not an AI that writes your thesis for you. It is a **structured research companion** — a set of expert agents that handle the systematic, tedious, and error-prone parts of academic work so you can focus on the parts that require your brain: choosing the right question, designing the methodology, interpreting what the results mean, and crafting the argument that ties it all together.

### Who is ResearchForge for?

| Audience | Use case |
|----------|---------|
| **PFE students** (Algerian/French engineering) | Full PFE workflow in French, with Algerian university conventions |
| **Master's students** | Research-based thesis from topic to submission |
| **PhD candidates** | Long-form document management, literature synthesis |
| **Journal/conference authors** | IMRaD paper structure, citation compliance, peer review simulation |
| **Research supervisors** | Review student drafts, generate structured feedback |

### What ResearchForge does NOT do

- It does not access the internet to search databases autonomously. It guides you through search strategies and processes what you provide.
- It does not guarantee citation accuracy. It verifies what it can and flags what it cannot — human verification of sources is required.
- It does not write your thesis for you. It writes drafts based on your research, which you must review, correct, and own intellectually.
- It does not replace a supervisor. The supervisor mode simulates feedback — your real supervisor's judgment remains final.

---

## 2. Core Philosophy

ResearchForge is built on four principles:

**1. Human in the loop — always.**
Every significant stage ends with a checkpoint where you confirm before the next stage begins. You never lose control of the direction of your work.

**2. Artifacts, not conversations.**
Every skill produces a file — a real, saved artifact you can read, edit, share, and build on. Nothing important lives only in the conversation.

**3. Gate before you proceed.**
Two skills (`rf-cite-check` and `rf-thesis-review`) are gate skills. They produce a rating. A section rated "Rewrite required" cannot be marked complete and move forward in the pipeline. Quality is enforced, not optional.

**4. Context accumulates.**
Every skill reads `_rf/research-context.md` — the project anchor file created by `rf-init`. Your topic, language, citation style, and deadline inform every agent's behavior automatically. You set it once; it flows through everything.

---

## 3. Installation

### Prerequisites

- Node.js 18 or higher
- An AI IDE: [Claude Code](https://claude.ai/code), [Gemini CLI](https://ai.google.dev/gemini-api/docs/gemini-cli), or [GitHub Copilot](https://github.com/features/copilot)

### Install ResearchForge globally

```bash
npm install -g researchforge
```

### Set up a new research project

Navigate to your project directory, then run:

```bash
cd my-pfe-project
researchforge install
# or the short alias:
rf install
```

The installer will ask you:
1. **Project name** — defaults to the current folder name
2. **Your name** — stored as project author
3. **Modules to install** — select all four (all are recommended)
4. **AI IDE** — Claude Code, Gemini CLI, or GitHub Copilot

After installation, your project directory contains:

```
_rf/                     ← ResearchForge project config
  config.toml            ← Installation settings
  research-context.md    ← Your research anchor (created by rf-init)
_rf-output/              ← All generated artifacts
.claude/commands/        ← Skill files (if Claude Code selected)
.gemini/commands/        ← Skill files (if Gemini CLI selected)
.github/instructions/    ← Skill files (if GitHub Copilot selected)
```

### Verify installation

```bash
rf status
```

Or open your AI IDE in the project directory and type `/rf-help`.

### Update to the latest version

```bash
npm update -g researchforge
rf update
```

---

## 4. Project Setup — rf-init

**Command:** `/rf-init`
**When to use:** First thing when starting any research project.
**Output:** `_rf/research-context.md`

`rf-init` is the foundation of every ResearchForge project. It creates the anchor file that all other skills read automatically. Running a skill without `rf-init` is like building without a blueprint — the agents won't know your language, citation style, or what kind of document you're producing.

### What rf-init collects

**Research type** — Choose from:
- `pfe` — Projet de Fin d'Études (Algerian/French engineering capstone)
- `master` — Research-based master's thesis
- `phd` — Doctoral dissertation
- `paper` — Journal or conference paper
- `report` — Research report

**Research topic** — A one-to-two paragraph description of your research question or problem. The agents use this to score relevance of papers, identify gaps, and align section drafts.

> **Common mistake:** "My thesis is about machine learning" is not a topic. Push yourself: "My thesis investigates the effect of transfer learning on Arabic speech recognition accuracy in low-resource settings." That specificity makes every downstream skill more precise.

**Target and deadline** — Your institution, supervisor's name, and submission or defense date. The `rf-status` skill uses the deadline to calculate days remaining.

**Citation style** — The format required by your institution or target journal:
- `apa` — APA 7th (social sciences, education, psychology)
- `ieee` — IEEE (engineering and computer science — default for PFE)
- `chicago` — Chicago author-date (humanities)
- `vancouver` — Vancouver (biomedical)
- `harvard` — Harvard (UK/Australian universities)

**Language** — `en` (English), `fr` (French), `ar` (Arabic), or `mixed`. All writing agents adapt their register accordingly.

### Modes

| Mode | When | Signal |
|------|------|--------|
| `create` | First time | No `_rf/research-context.md` exists |
| `update` | Revising the project context | "update my context", "change my topic" |

### Example interaction

```
You: /rf-init

RF: What kind of research work is this?
    1. PFE (Projet de Fin d'Études)
    2. Master's thesis
    3. PhD dissertation
    4. Journal/conference paper
    5. Research report

You: PFE

RF: Describe your research topic in one or two sentences.

You: Development of a deep learning model for automatic detection 
     of plant diseases from agricultural images using CNNs.

RF: What is the academic domain?

You: Computer Science / Agricultural Informatics

RF: Target institution and supervisor?

You: Université des Sciences et de la Technologie d'Oran — Mohamed Boudiaf (USTO-MB), 
     Supervisor: Dr. Bensalem

RF: Submission deadline?

You: June 15, 2026

RF: Citation style? (IEEE is standard for Algerian engineering PFE)

You: IEEE

RF: Language?

You: French (with English abstract)

RF: ✅ Research context saved to _rf/research-context.md
    
    Next: /rf-doc-ingest to load your reference documents
    Or:   /rf-lit-scout to find related papers
    Or:   /rf-pipeline to run the full workflow
```

---

## 5. The Pipeline — rf-pipeline

**Command:** `/rf-pipeline`
**When to use:** When you want the full guided workflow from setup to submission-ready document.
**Output:** All module artifacts + `_rf/pipeline-state.md` + final process record

`rf-pipeline` is the orchestrator. It chains all ResearchForge modules in sequence, maintains state between sessions, and enforces an integrity gate before marking your document complete.

### The 8 stages

```
Stage 1  rf-init            → Research context
Stage 2  rf-doc-ingest      → Documents loaded (optional)
Stage 3  rf-lit-scout       → Paper list
Stage 4  rf-lit-synthesize  → Literature review
Stage 5  rf-lit-gap         → Gap analysis + contribution statement
Stage 6  rf-thesis-structure → Chapter outline + page budget
Stage 7  rf-thesis-section  → Full document draft (section by section)
Stage 8  Integrity gate     → Citation audit + hallucination check
```

Each stage ends with a **checkpoint** where you type `CONTINUE` to advance or `PAUSE` to save and stop.

### Modes

| Mode | Use case | Trigger |
|------|---------|---------|
| `full` | Any document type, guided by research-context.md | default |
| `pfe` | PFE-specific with French defaults, Algerian conventions | "PFE pipeline", "pipeline mémoire" |
| `resume` | Pick up from a saved checkpoint | "resume", "continue from stage N" |

### Pausing and resuming

At any checkpoint, type `PAUSE`. ResearchForge saves the full state to `_rf/pipeline-state.md`, including:
- Which stage you're on
- All artifacts produced so far
- Your user decisions at each checkpoint

To resume in a future session:
```
/rf-pipeline resume
```

The pipeline reads the state file, verifies all artifacts still exist, and continues from where you stopped.

> **Important:** If you manually delete or move an artifact file that the pipeline recorded, the resume will fail on that stage and ask you to re-run it. Keep your `_rf-output/` folder intact.

### The integrity gate (Stage 8 — mandatory)

Stage 8 cannot be skipped. It runs:
1. **Citation audit** — every in-text citation matched to the reference list
2. **Hallucination scan** — any suspected hallucinations in the paper list checked against the document
3. **Style compliance** — all citations in the correct format
4. **Scope check** — no out-of-scope claims introduced in writing
5. **Completeness check** — all required sections present and non-empty

The gate produces a **PASS** or **FAIL** result. Critical issues (orphan citations, hallucinated sources cited in the document, missing sections) block completion. They must be fixed before the gate passes.

---

## 6. Module 1 — Document Analysis

**Skills:** `rf-doc-ingest`, `rf-doc-summarize`, `rf-doc-extract`
**Purpose:** Process long documents (up to 200+ pages) for research use.

### rf-doc-ingest

**Command:** `/rf-doc-ingest`
**What it does:** Profiles a document, extracts its table of contents, and creates a chunking plan for long documents.
**Output:** `_rf-output/doc-analysis/{name}_ingest-report.md`

Use this before `rf-doc-summarize` or `rf-doc-extract`. Ingestion is the preparation step.

**Modes:**

| Mode | Output | Trigger |
|------|--------|---------|
| `full` | Complete ingest report with TOC + chunking | default |
| `quick` | 5-line profile only | "quick", "just identify" |
| `batch` | Multiple documents in sequence | "batch", "all my PDFs", "these documents" |

**What the ingest report contains:**

- Document profile (title, authors, year, language, page count, type)
- Document role (source to cite / own draft / reference / dataset)
- Extracted or reconstructed table of contents
- Chunking plan for 30+ page documents with priority markings

**Example:**

```
You: /rf-doc-ingest

RF: Share the document — paste content, share file path, or attach.

You: [pastes a 120-page paper on plant disease detection]

RF: Profiling document...

    Title:   "Deep Learning for Plant Disease Detection: A Survey"
    Authors: Ahmed, K. et al.
    Year:    2024
    Pages:   ~120
    Type:    Survey paper
    Role:    Source to cite

    Table of Contents extracted: 7 major sections
    Chunking plan: 6 chunks (~20 pages each)
    Priority chunks (matched to your research topic): Chunks 3, 4, 5

    Ingest report saved: _rf-output/doc-analysis/ahmed2024_ingest-report.md

    Next: /rf-doc-summarize to generate a structured summary
```

---

### rf-doc-summarize

**Command:** `/rf-doc-summarize`
**What it does:** Generates a structured academic summary with executive summary, section breakdown, key arguments, methodology notes, and quotable passages.
**Output:** `_rf-output/doc-analysis/{name}_summary.md`

**Modes:**

| Mode | Output | Trigger |
|------|--------|---------|
| `full` | Executive summary + section breakdown + key arguments | default |
| `quick` | Executive summary only (200–400 words) | "quick", "gist", "just the summary" |
| `deep` | Full breakdown + methodology critique + quotable passages | "deep", "full breakdown", "critique" |

**What a full summary contains:**

1. **Executive summary** (200–400 words) — problem, approach, findings, limitations, relevance
2. **Section-by-section breakdown** — purpose, key content, relevance to your research
3. **Key arguments** — central claims with supporting evidence and strength assessment
4. **Methodology notes** — research design, sample, instruments, analysis approach
5. **Quotable passages** — 3–5 direct quotations with page numbers
6. **Relevance rating** — High / Medium / Low with explanation
7. **Citation** — pre-formatted in your project's citation style

---

### rf-doc-extract

**Command:** `/rf-doc-extract`
**What it does:** Extracts specific types of content from a document on demand — concepts, data, tables, methodology, named entities, or a specific section.
**Output:** `_rf-output/doc-analysis/{name}_extract.md`

**Modes (extraction types):**

| Mode | What you get | Trigger |
|------|-------------|---------|
| `concepts` | Technical terms + definitions | "extract concepts", "find definitions" |
| `data` | Tables, statistics, measurements | "extract data", "pull tables" |
| `methodology` | Research design, instruments, procedure | "extract methodology" |
| `entities` | Authors, tools, institutions, datasets | "extract entities" |
| `full` | All extraction types combined | default |

**Use case example:** You need the experimental results table from a 150-page technical report without reading the whole thing. Use:

```
/rf-doc-extract
Mode: data
Scope: Chapters 4 and 5 only
```

ResearchForge finds and reproduces all data tables in those chapters in Markdown format with context notes.

---

## 7. Module 2 — Literature Review

**Skills:** `rf-lit-scout`, `rf-lit-synthesize`, `rf-lit-gap`
**Purpose:** Build, synthesize, and find gaps in a body of literature.

This is the most intellectually intensive module. The three skills form a pipeline within a pipeline: scout → synthesize → gap. The output of each feeds the next.

### rf-lit-scout

**Command:** `/rf-lit-scout`
**What it does:** Builds a curated, relevance-scored, tiered, and verified paper list for your literature review.
**Output:** `_rf-output/literature/{date}_{run}_paper-list.md`

**Modes:**

| Mode | Process | Best for |
|------|---------|---------|
| `keyword` | Generates Boolean search string, finds 20–30 candidate papers | When you're starting from scratch |
| `seed` | Expands outward from one known paper | When you have one good reference |
| `seminal` | Maps foundational + recent papers in the field first | When exploring a new field |
| `manual` | Organizes and scores a list you've already assembled | When you've done manual searching |

**The paper list structure:**

Papers are organized into three tiers:

| Tier | Relevance | Instruction |
|------|-----------|-------------|
| **Tier 1** | 5 (Core) | Read fully — these must be cited in your literature review |
| **Tier 2** | 3–4 (High/Medium) | Read methodology + results; skim intro/conclusion |
| **Tier 3** | 1–2 (Low) | Abstract only; keep for completeness |

Each paper also gets **flags** where applicable:
- `[seminal]` — foundational, highly cited work
- `[recent]` — published in the last 2 years
- `[survey]` — a review paper that maps the field
- `[contested]` — findings disputed in the literature
- `[preprint]` — not yet peer-reviewed

**The verification report** appended to every paper list:
- Papers marked `[VERIFIED]` — existence confirmed
- Papers marked `[UNVERIFIED]` — insufficient evidence to verify
- Papers marked `[SUSPECTED_HALLUCINATION]` — strong hallucination signal — **must not be cited** until manually verified

> **Critical rule:** Never cite a `[SUSPECTED_HALLUCINATION]` paper in your thesis. Check it manually at Semantic Scholar, Google Scholar, or your field's database first. If you can't find it, remove it. A hallucinated citation in a submitted document is an academic integrity violation.

**Agent team inside rf-lit-scout:**

| Agent | What it does |
|-------|-------------|
| `research_question_agent` | Transforms your topic into a precise Boolean search string using the FINER framework |
| `bibliography_agent` | Builds the paper list, scores relevance, assigns tiers, applies flags |
| `source_verification_agent` | Verifies each paper's existence, flags hallucinations and preprints |

---

### rf-lit-synthesize

**Command:** `/rf-lit-synthesize`
**What it does:** Transforms your paper list into a coherent literature review narrative — not a list of summaries, but a thematically organized academic text with in-text citations.
**Output:** `_rf-output/literature/{date}_{run}_synthesis.md`

**Modes:**

| Mode | Organization | Best for |
|------|-------------|---------|
| `theme` | Grouped by conceptual theme | Most thesis and PFE literature reviews |
| `chronological` | Ordered by publication date | Historical surveys, fields with clear evolution |
| `methodology` | Grouped by research method | Methodology-focused reviews |

**The synthesis writing rules (enforced by the synthesis_writer_agent):**

DO:
- Compare and contrast: "Smith (2021) and Lee (2022) both find X, though they diverge on Y"
- Show field evolution: "Early work focused on X; recent studies have shifted toward Y"
- Signal agreement/disagreement explicitly between papers
- Hedge claims: "suggests", "indicates", "provides evidence that"

DO NOT:
- Write "Paper X says… Paper Y says…" as a sequential list — this is a common error
- Summarize each paper independently — synthesis means integrating across papers
- Overquote — paraphrase and cite; direct quotes should be under 10% of word count
- State claims as facts: never "X proves Y"; always "X suggests Y"

**The editor_agent** reviews the draft after writing and checks:
- Coverage (all Tier 1 papers cited at least once)
- Transitions between theme sections
- Citation style compliance
- Tone violations

---

### rf-lit-gap

**Command:** `/rf-lit-gap`
**What it does:** Identifies what is missing in the literature and produces the contribution statement that justifies why your research needs to exist.
**Output:** `_rf-output/literature/{date}_{run}_gap-analysis.md`

**Modes:**

| Mode | Output | Trigger |
|------|--------|---------|
| `full` | Complete gap taxonomy + positioning + contribution draft | default |
| `quick` | Top 3 gaps as bullet points | "quick", "just the gaps" |

**The six gap types the gap_analyst_agent scans for:**

| Type | What it looks like in the literature |
|------|-------------------------------------|
| **Empirical** | A phenomenon unstudied in a specific context or population |
| **Methodological** | Right question, wrong methods (e.g., all studies use self-report only) |
| **Theoretical** | Existing frameworks don't explain an observed phenomenon |
| **Replication** | Results from one geography/context not validated elsewhere |
| **Contradiction** | Two bodies of work disagree with no reconciling study |
| **Recency** | The field has evolved past a major shift that literature hasn't addressed |

**The gap_analyst_agent's best evidence sources:**

1. **"Future work" / "Limitations" sections** in papers — authors explicitly call out gaps
2. **Survey papers** — they map the field and name underexplored areas
3. **Pattern analysis** — if all Tier 1 papers use the same population or method, that's a replication gap

**The positioning_agent** then:
1. Maps your research topic to the most relevant gap
2. Validates the fit (is the contribution claim realistic for your document type?)
3. Writes a 2–3 paragraph "contribution statement" ready to paste into your Introduction

**Example contribution statement output:**

```
Existing research has established the effectiveness of CNN-based models for plant 
disease detection in controlled laboratory settings (Ahmed et al., 2024; Zhao & 
Liu, 2023). Transfer learning approaches have further improved accuracy on 
limited datasets (Park, 2022).

However, these studies have been conducted exclusively on datasets from North 
American and European agricultural contexts [1, 3, 4, 6, 9]. No study has 
evaluated the performance of such models on Algerian crop varieties under field 
conditions, which differ significantly in lighting, soil, and disease prevalence.

The present study addresses this replication gap by developing and evaluating 
a CNN-based plant disease detection model trained on an original dataset of 
3,000 images collected from agricultural zones in the Oran region. This 
contributes initial evidence for the applicability of transfer learning to 
Algerian agricultural conditions.
```

This text goes directly into Chapter 1 (Introduction) of the PFE or thesis.

---

## 8. Module 3 — Citation Manager

**Skills:** `rf-cite-generate`, `rf-cite-format`, `rf-cite-check`
**Purpose:** Build, format, and audit the reference list for the document.

### rf-cite-generate

**Command:** `/rf-cite-generate`
**What it does:** Generates properly formatted citations from DOI, URL, paper title, or manual details. Adds to a running reference list.
**Output:** `_rf-output/citations/references.md` (appended each time)

**Modes:**

| Mode | Trigger |
|------|---------|
| `single` | default — one citation at a time |
| `batch` | "cite all these", "generate references for this list" |
| `from-doc` | "extract all references from this paper" |

**Input options:**

- **DOI** — `10.1145/1234567.1234568` — most reliable, full metadata extracted
- **URL** — web page, preprint, report
- **Paper title** — searches for the DOI and full metadata
- **Manual details** — you provide all fields

**Supported citation styles:** APA 7th, IEEE, Chicago, Vancouver, Harvard

**Example:**

```
You: /rf-cite-generate

RF: What would you like to cite?

You: DOI: 10.1016/j.compag.2024.108943

RF: Found: "Deep learning for plant disease detection: A comprehensive survey"
    Ahmed, K., Mansouri, R., & Belkacemi, H. (2024).
    Computers and Electronics in Agriculture, 218, 108943.
    
    APA 7th:
    Ahmed, K., Mansouri, R., & Belkacemi, H. (2024). Deep learning for plant 
    disease detection: A comprehensive survey. Computers and Electronics in 
    Agriculture, 218, 108943. https://doi.org/10.1016/j.compag.2024.108943
    
    In-text: (Ahmed et al., 2024)
    
    Added to _rf-output/citations/references.md — Total references: 14
```

---

### rf-cite-format

**Command:** `/rf-cite-format`
**What it does:** Reformats an existing reference list to a target citation style, or cleans inconsistently formatted references.
**Output:** `_rf-output/citations/{date}_{run}_references-formatted.md`

**Modes:**

| Mode | Trigger |
|------|---------|
| `convert` | "reformat to APA", "convert to IEEE" |
| `clean` | "clean my references", "fix formatting" |

**Common use case:** You assembled references from multiple sources (copy-pasted from Google Scholar, some in APA, some in a custom format). Use `rf-cite-format` to normalize everything to your project's citation style in one pass.

---

### rf-cite-check *(Gate Skill)*

**Command:** `/rf-cite-check`
**What it does:** Audits your document draft — matches every in-text citation to a reference list entry, flags orphans, uncited references, and style violations.
**Output:** `_rf-output/citations/{date}_{run}_citation-check-report.md`

This is a **gate skill**. Critical issues block pipeline progression until fixed.

**Modes:**

| Mode | Trigger |
|------|---------|
| `full` | Complete audit (all issue types) — default |
| `quick` | Critical issues only (orphans + placeholders) |

**Issue types and severity:**

| Type | Description | Severity |
|------|-------------|----------|
| A — Orphan citation | In-text `(Smith, 2021)` with no matching reference | **Critical** |
| B — Uncited reference | Reference in list, never cited in body | Major |
| C — Name mismatch | In-text "Smith" vs. reference "Smyth" | Major |
| D — Year mismatch | In-text 2021, reference says 2022 | Major |
| E — Style violation | Wrong format for project citation style | Minor |
| F — Duplicate | Same source under two different keys | Minor |

**Gate rule:** Any Type A issue or remaining `[CITATION NEEDED]` placeholder = FAIL. The pipeline integrity gate cannot pass until these are resolved.

---

## 9. Module 4 — Thesis Builder

**Skills:** `rf-thesis-structure`, `rf-thesis-section`, `rf-thesis-review`
**Purpose:** Plan, write, and review the complete academic document.

### rf-thesis-structure

**Command:** `/rf-thesis-structure`
**What it does:** Generates a complete document structure tailored to your research type, topic, and institutional conventions — with a chapter outline, section purposes, page budget, and recommended writing order.
**Output:** `_rf-output/thesis/{date}_{run}_structure.md`

**Modes:**

| Mode | Conventions applied | Trigger |
|------|-------------------|---------|
| `pfe` | Algerian/French engineering PFE (6 chapters, MESRS) | "PFE", "mémoire", default if type=pfe |
| `master` | International research thesis (6 chapters, IMRaD-extended) | "master", "thesis" |
| `paper` | Journal/conference paper (IMRaD, venue-specific adjustments) | "paper", "article" |
| `custom` | User-guided from scratch | "custom", unclear type |

**What you get:**

**1. Chapter outline (2-level depth)**
Adapted to your specific topic — section names are not generic. If your research is on CNNs for plant disease, Chapter 3 is "CNN Architecture and Training Methodology", not just "Methodology".

**2. Page budget**
Realistic page targets per chapter. The `page_budget_agent` flags imbalances:
- Over-scoped chapters (>35% of total)
- Under-scoped literature reviews (<15 pages for a master's)
- Misaligned introduction/conclusion ratios

**3. Writing order**
The recommended order counterintuitively puts Introduction last:

```
1. Methodology (most concrete, establishes your scope)
2. Results (the core contribution)
3. Literature Review (update after results reveal what's relevant)
4. Discussion (requires results)
5. Conclusion (second-to-last)
6. Introduction (LAST — you can only introduce what you've already written)
7. Abstract (final — summarizes the complete work)
```

This is not a mistake. Experienced researchers write Introduction last. The introduction frames a completed argument — it cannot be written honestly until the argument exists.

**Agent team:**

| Agent | Role |
|-------|------|
| `structure_architect_agent` | Generates and adapts the chapter/section hierarchy |
| `page_budget_agent` | Assigns realistic page targets, flags imbalances |

---

### rf-thesis-section

**Command:** `/rf-thesis-section`
**What it does:** Writes a full draft of a specific chapter or section in academic prose, in the document's language, with citations injected automatically.
**Output:** `_rf-output/thesis/{date}_{run}_{section_name}_draft.md`

**Modes:**

| Mode | Trigger |
|------|---------|
| `write` | "write chapter N", "draft methodology" — from scratch |
| `expand` | "expand this", "flesh out" — develops your notes into prose |
| `translate` | "translate to French", "traduis en arabe" — converts a section |

**Section-type rules (enforced by draft_writer_agent):**

Every section type has specific rules that the agent follows rigidly:

**Introduction:**
Opens with a hook (concrete statistic or contrast — never a rhetorical question), then: context → problem statement → gap → objectives → scope → contributions → document structure. Written last in practice.

**Literature Review:**
Uses `rf-lit-synthesize` output as the base. Adds opening and closing paragraphs. Never re-summarizes papers individually.

**Methodology:**
Written as if a competent researcher in the same field could reproduce the work from this section alone. Justifies design choices, describes procedure step by step.

**Results:**
Presents only. No interpretation. Organized by research question. Every quantitative result includes value, unit, and precision.

**Discussion:**
Interprets. Compares to prior work. Proposes explanations for unexpected findings. States implications (theoretical and practical).

**Conclusion:**
Summary → numbered findings → contributions → limitations → specific future work. Never introduces new citations.

**Abstract:**
150–300 words. No citations. Bilingual for PFE (FR + EN, plus AR optional).

**The citation_agent** runs during writing and:
- Injects in-text citations from your reference list as prose is generated
- Inserts `[CITATION NEEDED: {claim}]` when a claim needs a source that isn't in the list
- Reports how many placeholders remain at the end

> All `[CITATION NEEDED]` placeholders must be resolved before `rf-cite-check` will pass.

**For sections over 15 pages:** ResearchForge writes sub-section by sub-section and shows you each before continuing. You can redirect before the full chapter is written.

---

### rf-thesis-review *(Gate Skill)*

**Command:** `/rf-thesis-review`
**What it does:** Reviews a section with the rigour of an academic supervisor or jury member — checking argument quality, academic tone, citation compliance, clarity, and structure.
**Output:** `_rf-output/thesis/{date}_{run}_{section_name}_review.md`

This is a **gate skill**. Sections rated "Rewrite required" block pipeline progression.

**Modes:**

| Mode | Agents active | Trigger |
|------|--------------|---------|
| `full` | All three reviewers | default |
| `argument` | argument_reviewer_agent only | "check reasoning", "is my logic sound" |
| `tone` | tone_reviewer_agent only | "check my tone", "is this academic enough" |
| `supervisor` | Socratic dialogue (max 8 rounds) | "supervisor mode", "guide me to improve" |

**The four-agent review team:**

| Agent | What it checks |
|-------|---------------|
| `argument_reviewer_agent` | Claims supported? Circular reasoning? Counter-arguments acknowledged? |
| `tone_reviewer_agent` | First person? Colloquialisms? Hedging present? Tense consistency? |
| `structure_reviewer_agent` | Paragraph topic sentences? Transitions present? Logical sequence? |
| `supervisor_agent` | Socratic dialogue — asks questions that lead you to find issues yourself |

**Rating scale:**

| Rating | Meaning |
|--------|---------|
| Ready to submit | Zero failures — proceed |
| Minor revisions | 1–3 minor issues — fix and continue |
| Major revisions | Any argument/citation issue or 4+ minor — revise before next section |
| Rewrite required | Fundamental flaw — do not proceed until re-reviewed at "Major revisions" or better |

**Supervisor mode** is the most powerful mode for learning:

```
You: /rf-thesis-review supervisor mode

RF (as supervisor): Let's look at this methodology section together.
                    I noticed you say "The experiment was conducted."
                    Who conducted it? When? Under what conditions?

You: I conducted it over 3 weeks in January 2026 at the university lab.

RF: Good. And how would you rewrite that sentence to make that explicit 
    without using "I"?

You: "The experiment was conducted at [lab name] over a three-week period 
     in January 2026."

RF: Better. Does that sentence now contain all the information a reader 
    needs to understand the experimental context?
```

This mode is recommended for any section before final submission — it improves your own understanding of what makes academic writing strong.

---

## 10. Core Utilities — rf-help, rf-status

### rf-help

**Command:** `/rf-help`
**What it does:** Displays the full skill catalog organized by module with trigger phrases and recommended next steps based on your current project state.

Use this whenever you're unsure which skill to use next. If a research context exists, `rf-help` tailors its recommendations to your project type and current stage.

### rf-status

**Command:** `/rf-status`
**What it does:** Scans your `_rf-output/` directory and `_rf/research-context.md` to produce a project progress snapshot.

**Example output:**

```
ResearchForge — Project Status
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Project:   Détection automatique de maladies végétales
Type:      PFE
Deadline:  2026-06-15 — 36 days remaining
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ✅ Research context       initialized
  ✅ Document analysis      3 documents processed
  ✅ Literature scout       22 papers (6 Tier 1, 11 Tier 2, 5 Tier 3)
  🔄 Literature review      scout done, synthesis pending
  ❌ Gap analysis           not started
  ❌ Citation list          not started
  ❌ Thesis structure       not started
  ❌ Thesis sections        not started

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Recommended next step: /rf-lit-synthesize
```

---

## 11. Agent Teams — How They Work

Each ResearchForge skill contains a team of named agents. Understanding how they work helps you understand what's happening when a skill runs.

### What an agent is

An agent is a specialized sub-role that activates during a skill's execution. Each agent has:
- A defined **role** — what it is responsible for
- **Iron rules** — behaviors it must and must not perform
- **Output format** — what it produces
- **Failure modes** — what it explicitly guards against

Agents do not run independently — they are activated by the skill's orchestration logic in the `steps/` files.

### The agent model in practice

When you run `/rf-lit-scout`, three agents activate in sequence:

```
Step 1: research_question_agent
   → Transforms your topic into a Boolean search string
   → Presents the query for your validation
   → You approve or modify

Step 2: bibliography_agent
   → Builds the paper list using the validated query
   → Scores relevance 1–5 against your research question
   → Assigns tiers, applies flags

Step 3: source_verification_agent
   → Checks each paper for existence signals
   → Flags [SUSPECTED_HALLUCINATION] and [UNVERIFIED]
   → Appends verification report to paper list
```

You interact with the skill as a unified experience — the agent boundaries are invisible unless you read the agent definition files.

### Key agents across the system

| Agent | Skill | Critical responsibility |
|-------|-------|------------------------|
| `research_question_agent` | rf-lit-scout | Rejects vague topics ("AI") — pushes for specificity |
| `source_verification_agent` | rf-lit-scout | Last line of defense against hallucinated citations |
| `bibliography_agent` | rf-lit-scout | Relevance scoring, deduplication, tiering |
| `synthesis_writer_agent` | rf-lit-synthesize | Writes thematic narrative (not sequential summaries) |
| `editor_agent` | rf-lit-synthesize | Reviews coverage and coherence after writing |
| `gap_analyst_agent` | rf-lit-gap | Scans 6 gap types, evidence-based |
| `positioning_agent` | rf-lit-gap | Writes the contribution statement |
| `structure_architect_agent` | rf-thesis-structure | Adapts templates to your specific topic |
| `page_budget_agent` | rf-thesis-structure | Flags structural imbalances |
| `draft_writer_agent` | rf-thesis-section | Section-type–specific writing rules |
| `citation_agent` | rf-thesis-section | Injects citations, inserts [CITATION NEEDED] |
| `argument_reviewer_agent` | rf-thesis-review | Finds unsupported claims and overstatements |
| `supervisor_agent` | rf-thesis-review | Socratic improvement dialogue |
| `integrity_agent` | rf-pipeline | Mandatory pre-submission 5-check gate |
| `orchestrator_agent` | rf-pipeline | Stage sequencing and checkpoint management |
| `state_tracker_agent` | rf-pipeline | Reads/writes pipeline state, artifact verification |

---

## 12. Modes — The Full Reference

Every ResearchForge skill supports multiple modes. Mode detection is automatic — ResearchForge reads your invocation and routes to the right entry prompt.

### Detection signals

You never need to type a mode name explicitly. ResearchForge detects intent:

| What you type | Detected mode |
|---------------|--------------|
| `/rf-lit-scout "find papers about CNNs"` | keyword |
| `/rf-lit-scout "like this paper: [paper]"` | seed |
| `/rf-lit-scout "what are the foundational papers in computer vision"` | seminal |
| `/rf-lit-scout "I have a list of 20 papers to organize"` | manual |

If the signal is ambiguous, ResearchForge asks before proceeding.

### Full mode table

See `MODE_REGISTRY.md` in the project root for the complete 25-mode reference table.

### Oversight levels

Each mode has an oversight level that tells you how much you need to interact:

| Level | Interaction required |
|-------|---------------------|
| **Very High** | Dialogue-based — you drive every decision |
| **High** | You confirm key decisions before the skill proceeds |
| **Medium** | Structured output with a few decision points |
| **Low** | Near-automatic — minimal input needed |

---

## 13. Workflow Recipes

### Recipe 1 — PFE from scratch (full pipeline)

Estimated time: 10–20 hours of active work spread across several sessions.

```bash
# Session 1 — Setup
/rf-pipeline pfe
# Follow the pipeline: setup → lit scout → synthesis → gap → structure

# Sessions 2–5 — Writing (one chapter per session)
/rf-thesis-section "Chapitre 3 — Conception et architecture"
/rf-thesis-review
/rf-thesis-section "Chapitre 4 — Réalisation et tests"
/rf-thesis-review
/rf-thesis-section "Chapitre 2 — État de l'art"
/rf-thesis-review
# ... continue chapter by chapter

# Final session
/rf-cite-check
# Fix any issues
/rf-thesis-section "Introduction générale"
/rf-thesis-section "Conclusion générale"
# Run pipeline integrity gate (or run from pipeline resume)
```

---

### Recipe 2 — Literature review for an existing project

You already have a topic and some papers. You need a literature review chapter.

```bash
# Step 1: Initialize (if not done)
/rf-init

# Step 2: Organize your papers
/rf-lit-scout manual
# Paste your list of papers/DOIs

# Step 3: Synthesize
/rf-lit-synthesize theme

# Step 4: Find gaps
/rf-lit-gap full

# Step 5: Write the chapter
/rf-thesis-structure master  # If not done
/rf-thesis-section "Chapter 2 - Literature Review" write

# Step 6: Review
/rf-thesis-review full
```

---

### Recipe 3 — Processing a long reference document

You have a 200-page technical book or report to mine for your research.

```bash
# Step 1: Ingest
/rf-doc-ingest
# Provide the document. Get the chunking plan.

# Step 2: Summarize (full mode for thorough analysis)
/rf-doc-summarize deep

# Step 3: Extract what you need
/rf-doc-extract data          # Pull all tables and statistics
/rf-doc-extract methodology   # Extract the research procedure

# Step 4: Generate a citation
/rf-cite-generate             # Add it to your reference list
```

---

### Recipe 4 — Citation audit before submission

Your thesis is written. Final check before sending to supervisor.

```bash
# Step 1: Check all citations
/rf-cite-check full
# Fix all Critical and Major issues

# Step 2: Format the reference list
/rf-cite-format convert
# Ensure everything is in IEEE / APA / your project style

# Step 3: Review the most important sections
/rf-thesis-review "Chapter 1 - Introduction" full
/rf-thesis-review "Chapter 5 - Discussion" full

# Step 4: Run the integrity gate
/rf-pipeline resume
# Or invoke the integrity check directly through the pipeline
```

---

### Recipe 5 — Quick start for a paper (7-day sprint)

You have 7 days to write a 10-page conference paper.

```
Day 1: /rf-init (paper mode) → /rf-lit-scout keyword → /rf-lit-synthesize theme
Day 2: /rf-lit-gap full → /rf-thesis-structure paper
Day 3: /rf-thesis-section "Introduction" write → /rf-thesis-review
Day 4: /rf-thesis-section "Methodology" write → /rf-thesis-review
Day 5: /rf-thesis-section "Results" write → /rf-thesis-review
Day 6: /rf-thesis-section "Discussion" write → /rf-thesis-section "Conclusion" write
Day 7: /rf-cite-check full → /rf-cite-format → final polish
```

---

## 14. Gate Skills — How Blocking Works

Two skills are gate skills: `rf-cite-check` and `rf-thesis-review`. One integrity gate is embedded in `rf-pipeline` Stage 8.

### What "blocking" means

A gate skill produces a **pass/fail result**. A failed gate:
- Records the failure in the artifact file
- Tells you specifically what must be fixed
- Prevents the pipeline from advancing to the next stage (if running inside `rf-pipeline`)

If you are running skills individually (not through the pipeline), blocking is advisory — you can proceed, but you're warned that the document is not submission-ready.

### rf-thesis-review rating decisions

| Rating | Blocking? | What to do |
|--------|-----------|-----------|
| Ready to submit | NO | Proceed |
| Minor revisions | NO | Fix minor issues, then proceed |
| Major revisions | YES (in pipeline) | Revise using `rf-thesis-section expand`, re-review |
| Rewrite required | YES | Substantial rewrite needed — `rf-thesis-section write` a new draft |

### rf-cite-check gate decision

| Result | Blocking? | Cause |
|--------|-----------|-------|
| PASS | NO | Zero Type A issues, no placeholders |
| FAIL | YES | Any orphan citation or `[CITATION NEEDED]` remaining |

### How to handle a gate failure

**For a citation failure (Type A):**
1. `rf-cite-check` tells you exactly which in-text citation has no match
2. Either add the reference: `/rf-cite-generate` with the paper's DOI
3. Or remove the in-text citation from the draft if it was accidental
4. Re-run `/rf-cite-check` to confirm resolution

**For a section "Rewrite required":**
1. Read the review report carefully — the "Priority Fixes" section lists issues in order
2. Address the fundamental flaw first (usually an argument/structure issue, not tone)
3. Use `/rf-thesis-section expand` to revise: share your notes and the reviewer's feedback
4. Re-run `/rf-thesis-review` — aim for "Major revisions" or better before moving on

---

## 15. Multi-Language Support

ResearchForge supports French, English, and Arabic throughout.

### How language detection works

All agents read `language` from `_rf/research-context.md`. Once set at `rf-init`, it flows automatically — you do not need to specify language in each skill invocation.

### What adapts by language

| Component | Language adaptation |
|-----------|-------------------|
| `draft_writer_agent` | Writes in EN / FR / AR with appropriate academic register |
| `rf-thesis-structure` pfe mode | Section names in French (Chapitre, Introduction générale, etc.) |
| `rf-lit-synthesize` | Synthesis narrative in the document's primary language |
| `rf-thesis-section` abstract | Bilingual abstract production (FR + EN for PFE, or FR + EN + AR) |
| `supervisor_agent` | Conducts Socratic dialogue in the user's language |
| Citation formatting | Follows the same rules regardless of language |

### French academic register (for PFE and French master's)

The `draft_writer_agent` enforces French academic conventions:
- Third person: "cette étude montre", "les résultats indiquent"
- No first person: never "j'ai développé" — use "le système développé"
- Technical terms: English terms are acceptable where no standard French equivalent exists ("machine learning", "deep learning", "pipeline") but translate where possible ("données" not "data", "modèle" not "model")
- Hedging: "suggère", "indique", "semble montrer", "il apparaît que"

### Arabic support

Arabic sections are written in formal academic Arabic (فصحى). The agent does not mix darija or technical English borrowings into the prose. Technical terms established in Arabic academic usage are preferred; English terms are acceptable in parentheses for first use.

---

## 16. PFE-Specific Guide

This section is specifically for Algerian engineering PFE students.

### The PFE structure ResearchForge generates

```
Page de garde
Dédicaces
Remerciements
Résumé (Français + Anglais + Arabe)
Table des matières
Liste des figures
Liste des tableaux
Liste des abréviations

Introduction générale                    [5–8 pages]

Chapitre 1 — État de l'art              [20–30 pages]
  1.1 Contexte et problématique
  1.2 Revue de la littérature
  1.3 Synthèse et positionnement critique

Chapitre 2 — Analyse et spécification   [15–20 pages]
  2.1 Analyse des besoins
  2.2 Spécification fonctionnelle
  2.3 Modélisation (UML, etc.)

Chapitre 3 — Conception et architecture [15–20 pages]
  3.1 Architecture générale
  3.2 Conception détaillée
  3.3 Choix technologiques et justification

Chapitre 4 — Réalisation et tests      [15–20 pages]
  4.1 Environnement de développement
  4.2 Implémentation
  4.3 Tests, résultats et évaluation

Conclusion générale et perspectives     [5–8 pages]

Bibliographie (IEEE format)
Annexes
```

### Adapting for AI/ML PFEs

For PFEs involving machine learning, `structure_architect_agent` adds:

In Chapitre 2:
- Section "Fondements théoriques" (networks, learning algorithms, metrics)

In Chapitre 3:
- Sub-sections: "Architecture du modèle", "Stratégie d'entraînement", "Jeu de données"

In Chapitre 4:
- Sub-sections: "Résultats expérimentaux", "Métriques d'évaluation", "Comparaison avec l'existant"

### The PFE pipeline

```bash
/rf-pipeline pfe
```

The PFE pipeline applies all the PFE-specific defaults automatically:
- Language: French
- Citation style: IEEE
- Structure: 6-chapter Algerian engineering format
- Abstract: trilingual (FR + EN + AR)

### Citation style for PFE

IEEE numbered citations are standard for Algerian engineering PFEs. Example:

In text: "Les CNN ont montré des résultats significatifs dans la détection de maladies [1], [3], [7]."

Reference list:
```
[1] K. Ahmed, R. Mansouri, et H. Belkacemi, "Deep learning for plant disease 
    detection: A comprehensive survey," Comput. Electron. Agric., vol. 218, 
    p. 108943, 2024, doi: 10.1016/j.compag.2024.108943.
```

### Common PFE mistakes ResearchForge guards against

| Mistake | How ResearchForge guards against it |
|---------|-------------------------------------|
| Lit review is just a list of paper summaries | `synthesis_writer_agent` enforces thematic narrative, not sequential summaries |
| No research gap stated | `rf-lit-gap` is required before `rf-thesis-structure` in the pipeline |
| Introduction written first | Writing order guidance puts Introduction last |
| Bibliography has wrong format | `rf-cite-format` standardizes to IEEE; `rf-cite-check` audits compliance |
| Claims without citations | `citation_agent` inserts `[CITATION NEEDED]` for every uncited factual claim |
| Plagiarized structure from another PFE | `structure_architect_agent` generates topic-specific section names |

---

## 17. File System Reference

After running ResearchForge, your project directory will contain:

```
your-project/
│
├── _rf/                              ← ResearchForge config
│   ├── config.toml                   ← Installation config
│   ├── research-context.md           ← Project anchor (Schema 01)
│   ├── pipeline-state.md             ← Pipeline checkpoint state (Schema 10)
│   ├── skill-registry.csv            ← Installed skills index
│   └── templates/                    ← Copied template files
│
├── _rf-output/                       ← All generated artifacts
│   ├── doc-analysis/                 ← Document Analysis outputs
│   │   ├── {name}_ingest-report.md   ← Schema 02
│   │   ├── {name}_summary.md         ← Schema 03
│   │   └── {name}_extract.md
│   │
│   ├── literature/                   ← Literature Review outputs
│   │   ├── {date}_{run}_paper-list.md      ← Schema 04
│   │   ├── {date}_{run}_synthesis.md       ← Schema 05
│   │   └── {date}_{run}_gap-analysis.md    ← Schema 06
│   │
│   ├── citations/                    ← Citation Manager outputs
│   │   ├── references.md             ← Schema 09 (master reference list)
│   │   ├── {date}_{run}_references-formatted.md
│   │   └── {date}_{run}_citation-check-report.md
│   │
│   ├── thesis/                       ← Thesis Builder outputs
│   │   ├── {date}_{run}_structure.md         ← Schema 07
│   │   ├── {date}_{run}_{section}_draft.md   ← Schema 08
│   │   └── {date}_{run}_{section}_review.md
│   │
│   └── pipeline/
│       └── {date}_{run}_process-record.md    ← Final pipeline report
│
├── .claude/commands/                 ← Skill files (Claude Code)
├── .gemini/commands/                 ← Skill files (Gemini CLI)
└── .github/instructions/            ← Skill files (GitHub Copilot)
```

### Naming conventions

Artifact files use `{date}_{run}` prefixes:
- `date` = `YYYY-MM-DD`
- `run` = `001`, `002`, etc. (increments each time the same skill runs)

This means you always have a history of runs. If a synthesis from two weeks ago was better than today's, you can find it in `_rf-output/literature/`.

### What you can safely edit

- `_rf/research-context.md` — edit directly or via `/rf-init update`
- Any `_rf-output/` artifact — these are your working documents; edit freely
- `.claude/commands/`, `.gemini/commands/`, `.github/instructions/` — do not edit these; run `rf update` instead

### What you should not edit

- `_rf/config.toml` — managed by the installer
- `_rf/pipeline-state.md` — managed by the pipeline; editing can corrupt the state

---

## 18. Troubleshooting

### "Not inside a ResearchForge project"

**Cause:** You ran `rf status` or another CLI command outside a project directory.
**Fix:** Navigate to your project directory (the one where you ran `rf install`) before running CLI commands. Slash commands in the IDE work from any subdirectory.

### A skill says "Run rf-init first"

**Cause:** `_rf/research-context.md` doesn't exist.
**Fix:** Run `/rf-init` and complete the setup. This file is required by all skills.

### The literature synthesis doesn't cite one of my Tier 1 papers

**Cause:** The paper didn't fit naturally into any of the identified themes.
**Fix:** The synthesis output includes a "Coverage Notes" section listing uncovered papers. Either:
1. Ask `rf-lit-synthesize` to extend (share the specific paper and where it should fit)
2. Add a brief standalone paragraph about it in the relevant theme section
3. Move it to Tier 2 if it's genuinely less relevant than you thought

### "SUSPECTED_HALLUCINATION" flag on a real paper

**Cause:** The verification agent couldn't confirm the paper's existence from the information available. This is a false positive — real papers can be flagged.
**Fix:**
1. Find the paper manually on Semantic Scholar, Google Scholar, or your field's database
2. Confirm it exists with the correct authors, year, and title
3. Note in the paper list that you've manually verified it
4. You can now safely cite it

### Gate keeps failing on the same citation

**Cause:** You fixed the in-text citation but not the reference list entry (or vice versa).
**Fix:** The citation auditor checks both. Fix both: update the in-text citation AND the corresponding reference list entry. Re-run `/rf-cite-check`.

### Section rating won't improve past "Major revisions"

**Cause:** Usually a fundamental argument structure issue that small edits don't resolve.
**Fix:** Read the review report's "Priority Fixes" section. Fix the top issue completely before addressing anything else. If the argument_reviewer_agent flagged `[CIRCULAR]` or `[UNSUPPORTED]` on a core claim, the whole section may need restructuring — not just sentence-level edits.

### Pipeline resume fails

**Cause:** An artifact was moved, renamed, or deleted since the last checkpoint.
**Fix:** Run `/rf-status` to see which artifacts are present. If a required artifact is missing, re-run the skill that should have produced it, then try `rf-pipeline resume` again.

---

## 19. Quick Reference Card

Cut out and keep. Everything you need to remember in one place.

### All commands

```
CORE
  /rf-init          Initialize or update your research project
  /rf-help          Show all skills and recommendations
  /rf-status        Project progress snapshot

PIPELINE
  /rf-pipeline      Full guided workflow (8 stages)
  /rf-pipeline pfe  PFE-specific pipeline
  /rf-pipeline resume  Continue from last checkpoint

DOCUMENT ANALYSIS
  /rf-doc-ingest    Profile and chunk a document
  /rf-doc-summarize Structured summary of a document
  /rf-doc-extract   Extract specific content (data, concepts, methodology)

LITERATURE REVIEW
  /rf-lit-scout     Build a curated, verified paper list
  /rf-lit-synthesize  Write the literature review narrative
  /rf-lit-gap       Identify research gaps + write contribution statement

CITATION MANAGER
  /rf-cite-generate Generate citations from DOI/URL/manual
  /rf-cite-format   Reformat a reference list to a target style
  /rf-cite-check    Audit citations (GATE — blocks on critical failures)

THESIS BUILDER
  /rf-thesis-structure  Generate chapter outline + page budget
  /rf-thesis-section    Write or expand a chapter/section
  /rf-thesis-review     Review a section (GATE — blocks on "Rewrite required")
```

### Recommended skill order

```
rf-init → rf-doc-ingest → rf-lit-scout → rf-lit-synthesize → rf-lit-gap
→ rf-thesis-structure → rf-thesis-section (× N chapters) → rf-thesis-review
→ rf-cite-check → submit
```

### Writing order for chapters

```
1. Methodology  2. Results  3. Literature Review  4. Discussion  
5. Conclusion  6. Introduction  7. Abstract
```

*(Introduction is always written last)*

### Citation severity

```
Critical (must fix): Orphan in-text citation, [CITATION NEEDED] remaining
Major (fix before submission): Uncited reference, name/year mismatch
Minor (fix when convenient): Style violation, duplicate entry
```

### Review ratings

```
Ready to submit → proceed
Minor revisions → fix, proceed
Major revisions → revise, re-review
Rewrite required → major restructure, re-review (BLOCKS pipeline)
```

### Gate rules

```
rf-cite-check FAIL → zero Type A issues required to PASS
rf-thesis-review BLOCK → "Major revisions" or better required
Pipeline Stage 8 → mandatory, cannot be skipped
```

---

*ResearchForge v1.1.0 — Built for researchers who take their work seriously.*
