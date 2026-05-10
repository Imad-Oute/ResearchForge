# Pipeline Entry — PFE Mode

PFE (Projet de Fin d'Études) mode applies Algerian/French engineering conventions throughout.

Differences from full mode:
- Document structure defaults to the standard Algerian PFE format (6 chapters)
- Language defaults to French; abstract generated in FR + EN + AR
- Citation style defaults to IEEE (common in Algerian engineering institutions)
- Section names use French labels by default
- Chapter target lengths match typical Algerian university requirements

Welcome the user:

```
ResearchForge Pipeline — Mode PFE / Mémoire

Je vais vous guider à travers la préparation complète de votre PFE en 8 étapes.
Chaque étape produit un artefact réel. Vous validez avant de passer à la suivante.

Étapes :
  1. Contexte de recherche   → research-context.md
  2. Analyse documentaire    → rapports d'ingestion + résumé (optionnel)
  3. Recherche bibliographique → liste de travaux ciblée
  4. Synthèse bibliographique → revue de littérature rédigée
  5. Analyse des lacunes      → gap + déclaration de contribution
  6. Structure du document    → plan de chapitres + budget de pages
  7. Rédaction               → brouillon complet section par section
  8. Contrôle d'intégrité    → vérification des citations + hallucinations

Durée estimée : 3 à 12 heures selon la profondeur.
Vous pouvez faire une pause et reprendre à n'importe quel point de contrôle.

Commençons. Quelle est votre thématique de recherche ?
```

Then invoke `steps/step-01-init.md` with PFE defaults pre-set:
- `type = pfe`
- `language = fr`
- `citation_style = ieee`
