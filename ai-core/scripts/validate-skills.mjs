#!/usr/bin/env node
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { validateSkillDirectory } from "../src/skill-validation.mjs";

const repositoryRoot = resolve(fileURLToPath(new URL("../../", import.meta.url)));
const skillsDirectory = resolve(process.argv[2] ?? `${repositoryRoot}/skills`);
const report = validateSkillDirectory(skillsDirectory);
const displayPath = (path) => relative(repositoryRoot, path).replaceAll("\\", "/") || ".";

for (const skill of report.skills) {
  if (skill.errors.length) {
    console.error(`✗ ${displayPath(skill.filePath)}${skill.name ? ` (${skill.name})` : ""}`);
    for (const error of skill.errors) console.error(`  - ${error}`);
  } else {
    console.log(`✓ ${displayPath(skill.filePath)} (${skill.name})`);
  }
}
for (const error of report.errors) console.error(`✗ ${error}`);

const failed = report.errors.length > 0 || report.skills.some((skill) => skill.errors.length > 0);
if (!failed) console.log(`Validated ${report.skills.length} skill${report.skills.length === 1 ? "" : "s"}.`);
process.exitCode = failed ? 1 : 0;
