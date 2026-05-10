# Section Entry — Translate Mode

The user wants a section translated to another language.

Ask: "Which section and which target language?"

Load the source section draft. `draft_writer_agent` translates while preserving:
- Academic register
- In-text citations (keep in same format)
- Technical terms (use established equivalents in target language; flag where no standard term exists)
- Section structure

Skip `citation_agent` (citations already present). Go directly to step-03 (write = translate).
Produce side-by-side if requested, or target language only.
