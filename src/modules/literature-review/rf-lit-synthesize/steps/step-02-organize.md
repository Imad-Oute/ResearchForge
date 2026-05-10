# Step 02 — Organize

Execute the organization strategy chosen by the mode prompt.

## theme
Activate `theme_analyst_agent`. Present the resulting clusters to the user:
```
I identified [N] themes:
  1. [Theme name] — [N papers] — "[one-sentence summary]"
  2. ...

Does this organization match your research angle? 
(Adjust theme names, merge clusters, or move papers before I start writing)
```
Wait for user confirmation before proceeding.

## chronological
Group papers into time periods. Present proposed periods:
```
Proposed timeline:
  • [Era 1: year range] — [N papers] — [key development]
  • [Era 2: year range] — [N papers] — [key development]
  • ...
Confirm or adjust?
```

## methodology
Group by method type. Present proposed method groups:
```
Method groups found:
  • [Method 1] — [N papers]
  • [Method 2] — [N papers]
  • ...
Confirm or adjust?
```

After user confirms the organization, proceed to step-03.
