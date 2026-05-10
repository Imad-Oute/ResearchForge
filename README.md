# ResearchForge

**AI-native research assistant CLI** — purpose-built for academic researchers, Master's students, and PFE candidates working on long-form scientific documents (up to 200+ pages).

ResearchForge installs as slash commands into your AI IDE (Claude Code, Cursor, Windsurf) and gives you a complete research workflow — from document analysis to thesis submission.

---

## What it does

| Module | Skills | What you get |
|--------|--------|-------------|
| **Document Analysis** | `rf-doc-ingest`, `rf-doc-summarize`, `rf-doc-extract` | Load, chunk, summarize, and extract content from 200+ page PDFs |
| **Literature Review** | `rf-lit-scout`, `rf-lit-synthesize`, `rf-lit-gap` | Build paper lists, synthesize reviews, identify research gaps |
| **Citation Manager** | `rf-cite-generate`, `rf-cite-format`, `rf-cite-check` | Generate, reformat, and validate citations (APA, IEEE, Chicago…) |
| **Thesis / PFE Builder** | `rf-thesis-structure`, `rf-thesis-section`, `rf-thesis-review` | Plan structure, draft sections, get supervisor-level critique |

---

## Install

```bash
npm install -g researchforge
```

Then in your research project directory:

```bash
researchforge install
# or
rf install
```

This installs ResearchForge skills as slash commands in your AI IDE.

---

## Usage

Once installed, open your AI IDE and use slash commands:

```
/rf-init              → Set up your research project (topic, type, deadline, citation style)
/rf-help              → See all available commands
/rf-doc-ingest        → Load a PDF or document for analysis
/rf-lit-scout         → Find related papers
/rf-lit-synthesize    → Write your literature review
/rf-lit-gap           → Identify research gaps
/rf-thesis-structure  → Plan your thesis/PFE structure
/rf-thesis-section    → Write a specific chapter
/rf-cite-generate     → Generate a citation
/rf-cite-check        → Validate all citations in your draft
/rf-thesis-review     → Get supervisor-level feedback
/rf-status            → Check project progress
```

---

## Recommended workflow

```
rf-init
  └─ rf-doc-ingest → rf-doc-summarize → rf-doc-extract
  └─ rf-lit-scout → rf-lit-synthesize → rf-lit-gap
  └─ rf-thesis-structure
       └─ rf-thesis-section (repeat per chapter)
            └─ rf-thesis-review
  └─ rf-cite-generate → rf-cite-check
```

---

## Supported citation styles

APA 7th · IEEE · Chicago · Vancouver · Harvard

---

## Supported document types

- PFE (Projet de Fin d'Études) — Algerian/French engineering capstone
- Master's thesis
- PhD dissertation
- Journal/conference paper
- Research report

---

## Supported languages

English · French · Arabic · Mixed

---

## CLI commands

```bash
researchforge install    # Set up a new project
researchforge update     # Update skills to latest version
researchforge status     # Show installed modules and skill count
researchforge --help     # Help
```

---

## License

MIT
