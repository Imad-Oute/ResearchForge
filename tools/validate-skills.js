'use strict';

const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '../src');
let errors = 0;
let warnings = 0;
let checked = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    const hasSkill = fs.existsSync(path.join(fullPath, 'SKILL.md'));
    const hasManifest = fs.existsSync(path.join(fullPath, 'rf-skill-manifest.yaml'));

    if (hasSkill || hasManifest) {
      checked++;
      const name = entry.name;

      if (!hasSkill) {
        console.error(`  ERROR  ${name}: missing SKILL.md`);
        errors++;
      }
      if (!hasManifest) {
        console.warn(`  WARN   ${name}: missing rf-skill-manifest.yaml`);
        warnings++;
      }

      if (hasSkill) {
        const content = fs.readFileSync(path.join(fullPath, 'SKILL.md'), 'utf8');
        if (!content.startsWith('---')) {
          console.warn(`  WARN   ${name}: SKILL.md missing frontmatter`);
          warnings++;
        }
        if (!content.includes('name:')) {
          console.error(`  ERROR  ${name}: SKILL.md missing name in frontmatter`);
          errors++;
        }
        if (!content.includes('description:')) {
          console.error(`  ERROR  ${name}: SKILL.md missing description in frontmatter`);
          errors++;
        }
      }
    }

    walk(fullPath);
  }
}

console.log('\nValidating ResearchForge skills…\n');
walk(SRC);

console.log(`\nChecked ${checked} skills — ${errors} errors, ${warnings} warnings`);
if (errors > 0) process.exit(1);
