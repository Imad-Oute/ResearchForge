### Complete skill anatomy (14 file types)

```
{skill-dir}/
  │
  ├── SKILL.md                        ← REQUIRED. Persona + full instructions.
  ├── customize.toml                  ← REQUIRED. Agent/workflow config block.
  ├── mh-skill-manifest.yaml          ← REQUIRED. MicroHard metadata + dependencies.
  │
  ├── workflow.md                     ← Workflow skills only. Human-readable pipeline.
  │                                     NOT read by Claude during execution — engineering doc.
  │
  ├── steps/                          ← Workflow skills only.
  │   ├── step-01-name.md             ← Numbered, sequential. Claude executes in order.
  │   ├── step-01b-continue.md        ← Resume branch for mid-session re-entry.
  │   └── step-02-name.md
  │
  ├── prompts/                        ← Mode-specific entry files (for complex skills).
  │   ├── create.md                   ← First-time run
  │   ├── resume.md                   ← Resuming from existing artifact
  │   └── validate.md                 ← Validate without re-running
  │
  ├── agents/                         ← Sub-agent definitions (invoked mid-skill).
  │   ├── devil-advocate.md
  │   ├── domain-expert.md
  │   └── skeptic-reviewer.md
  │
  ├── data/                           ← Context injection files.
  │   ├── _global-context.md          ← Injected into every step
  │   └── step-02-sources.md          ← Injected into step 02 only
  │
  ├── templates/                      ← Output artifact templates.
  │   └── primary-artifact.md
  │
  ├── references/                     ← Reference material (progressive disclosure).
  │   └── examples.md
  │
  ├── scripts/                        ← Skill-level Python scripts.
  │   └── validate_artifacts.py
  │
  └── checklist.md                    ← Quality gate checklist. Required for gate skills.
```

### File usage rules

| File | Required? | When to use |
|---|---|---|
| `SKILL.md` | YES (all skills) | Always. Main Claude instruction file. |
| `customize.toml` | YES (all skills) | Always. Agent or workflow config. |
| `mh-skill-manifest.yaml` | YES (all skills) | Always. Metadata for installer + state manager. |
| `workflow.md` | Recommended (workflow skills) | Engineering documentation, not Claude-read. |
| `steps/step-NN.md` | YES (workflow skills) | One per step, sequential. |
| `steps/step-NNb-continue.md` | When resume needed | Any workflow with 6+ steps. |
| `prompts/` | When modes exist | Skills with 3+ modes or 6+ steps. |
| `agents/` | Optional | Skills needing multi-perspective review or research. |
| `data/_global-*.md` | Optional | Shared context across all steps of a skill. |
| `data/step-NN-*.md` | Optional | Step-specific context injection. |
| `templates/` | Recommended (artifact producers) | Ensures consistent output structure. |
| `references/` | Optional (complex skills) | Examples, criteria (progressive disclosure). |
| `scripts/` | Optional | Computation Claude shouldn't do inline. |
| `checklist.md` | YES (gate skills) | Drives gate-review agent questioning. |
