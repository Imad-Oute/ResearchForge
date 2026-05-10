---
name: rf-thesis-structure
description: Generate a complete, detailed thesis or PFE structure tailored to the research topic, document type, and academic conventions. Produces a chapter-by-chapter outline with section headers, purpose of each section, estimated page counts, and writing order guidance. Trigger phrases: "create my thesis structure", "plan my PFE", "build my document outline", "what chapters do I need", "structure my thesis", "/rf-thesis-structure".
metadata:
  author: ResearchForge
  version: 1.0.0
  module: thesis-builder
---

# Thesis / PFE Structure Builder

Generate a complete document structure tailored to the user's research type, topic, domain, and institutional conventions.

## Before You Begin

Load `_rf/research-context.md` — document type, topic, domain, target institution/journal, language, and deadline are all required.

Also load if available:
- `_rf-output/literature/gap-analysis.md` — to align the structure with the research contribution
- `_rf-output/literature/synthesis.md` — to size the literature review chapter

Check if `_rf-output/thesis/structure.md` already exists. If yes, ask:
1. **Continue** — refine or expand an existing structure
2. **Revise** — the scope has changed, rebuild
3. **Start fresh** — new topic or major pivot

## Step 1 — Document Type and Convention

Based on the document type from research-context.md, apply the appropriate structural template:

### PFE (Projet de Fin d'Études) — Standard Algerian/French Engineering
Typical structure (80–120 pages):
1. Page de garde (Title page)
2. Dédicaces / Remerciements
3. Résumé (FR + EN + AR)
4. Table des matières
5. Liste des figures / Liste des tableaux
6. Introduction générale (5–8 pages)
7. Chapitre 1 — État de l'art / Revue de littérature (20–30 pages)
8. Chapitre 2 — Analyse et spécification (15–20 pages)
9. Chapitre 3 — Conception et architecture (15–20 pages)
10. Chapitre 4 — Implémentation et tests (15–20 pages)
11. Conclusion générale et perspectives (5–8 pages)
12. Bibliographie
13. Annexes (if applicable)

### Master's Thesis — Research-Based
Typical structure (100–180 pages):
1. Title page, Abstract, Acknowledgements
2. Table of Contents, List of Figures/Tables, Abbreviations
3. Chapter 1 — Introduction (10–15 pages)
   - Background, Problem Statement, Research Questions, Objectives, Scope, Structure of thesis
4. Chapter 2 — Literature Review (25–40 pages)
5. Chapter 3 — Research Methodology (15–25 pages)
6. Chapter 4 — Results and Analysis (25–35 pages)
7. Chapter 5 — Discussion (15–20 pages)
8. Chapter 6 — Conclusion (8–12 pages)
9. References
10. Appendices

### Journal/Conference Paper (8–30 pages)
Standard IMRaD: Introduction → Methods → Results → Discussion → Conclusion

### Research Report (variable)
Executive Summary → Introduction → Background → Findings → Recommendations → Conclusion → Annexes

## Step 2 — Topic-Specific Customization

The generic template is just the starting point. Customize based on the research topic:

Ask: "Does your research involve any of the following?" (select all that apply)
- Software development / implementation → add architecture, implementation, testing chapters
- Empirical data collection → add data collection, analysis methodology sections
- User studies / experiments → add experimental design, participants, procedure sections
- Systematic literature review → the lit review chapter is the main contribution, expand it
- Theoretical / conceptual framework → add a dedicated theory/framework chapter
- Case study → add case description and analysis sections

Adjust chapter names, order, and page estimates accordingly.

## Step 3 — Detailed Outline

For each chapter, generate a detailed 2-level outline:

```
## Chapter N — [Title] (~XX pages)
**Purpose:** [What this chapter does in the document's overall argument]
**Audience need:** [What questions this chapter answers for the reader]

### N.1 [Section Title]
[1-sentence description of what this section covers]

### N.2 [Section Title]
[...]

**Key outputs from this chapter:** [What facts/claims/artifacts the reader walks away with]
**Dependencies:** [What must be done/decided before writing this chapter]
```

## Step 4 — Page Budget

Propose a realistic page budget for each chapter:
- Total target: based on document type and institutional norms
- Per-chapter estimates: realistic, not padded
- Flag if any chapter is under-scoped (too few pages for what it must cover) or over-scoped

## Step 5 — Writing Order Recommendation

Don't recommend writing Chapter 1 first (the introduction is almost always written last in practice). Recommend:

1. Chapter 3 (Methodology) or equivalent — the most concrete, least ambiguous chapter
2. Chapter 2 (Literature Review) — build on the lit synthesis already done
3. Chapter 4 (Results/Implementation) — the core contribution
4. Chapter 5 (Discussion) — requires results to be written first
5. Chapter 6 (Conclusion) — written second-to-last
6. Chapter 1 (Introduction) — written last, frames everything

## Output

Save `_rf-output/thesis/{date}_{run}_structure.md`:

```markdown
# Thesis Structure — [Research Title]
**Type:** [PFE / Master's / PhD / Paper]
**Target pages:** [N]
**Language:** [language]
**Institution:** [institution]

---

## Document Outline

[Chapter-by-chapter detailed outline]

---

## Page Budget
| Chapter | Title | Target Pages |
|---------|-------|-------------|
| 1 | Introduction | 10–12 |
| ... | ... | ... |
| **Total** | | **120–140** |

---

## Recommended Writing Order
1. Chapter 3 — Methodology
2. Chapter 2 — Literature Review
...

## Next Steps
- Run `/rf-thesis-section` with "Chapter 3" to begin writing
- Run `/rf-lit-synthesize` if literature review isn't drafted yet
```

After saving, ask: "Which chapter would you like to start writing? I recommend starting with [recommended chapter]."
