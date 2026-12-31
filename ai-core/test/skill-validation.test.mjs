import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { discoverSkillFiles, REQUIRED_SECTIONS, validateSkill, validateSkillDirectory } from "../src/skill-validation.mjs";

function skillText({ name = "sample-skill", sections = REQUIRED_SECTIONS, emptySection = null } = {}) {
  const body = sections.map((title) => `## ${title}\n${title === emptySection ? "" : `Example content for ${title}.`}`).join("\n\n");
  return `---\nname: ${name}\ndescription: A sample skill for validator tests.\n---\n\n${body}\n`;
}

test("accepts a valid skill with all required fields and sections", () => {
  const result = validateSkill(skillText(), { directoryName: "sample-skill" });
  assert.deepEqual(result.errors, []);
  assert.equal(result.name, "sample-skill");
});

test("reports malformed or missing frontmatter", () => {
  const noFrontmatter = validateSkill("## Purpose\nText");
  assert.ok(noFrontmatter.errors.some((error) => error.includes("opening delimiter")));
  assert.ok(noFrontmatter.errors.some((error) => error.includes('"name"')));
  const noClose = validateSkill("---\nname: sample-skill\n");
  assert.ok(noClose.errors.some((error) => error.includes("closing delimiter")));
  const unmatchedQuote = validateSkill(skillText().replace("name: sample-skill", 'name: "sample-skill'));
  assert.ok(unmatchedQuote.errors.some((error) => error.includes("unmatched quote")));
  const invalidQuoted = validateSkill(skillText().replace("name: sample-skill", 'name: "sample"skill"'));
  assert.ok(invalidQuoted.errors.some((error) => error.includes("valid JSON string")));
});

test("checks kebab-case names, directory match, and description", () => {
  const result = validateSkill(skillText({ name: "Sample Skill" }), { directoryName: "other-skill" });
  assert.ok(result.errors.some((error) => error.includes("lowercase kebab-case")));
  assert.ok(result.errors.some((error) => error.includes("must match its directory")));
});

test("requires every section exactly once with content", () => {
  const missing = validateSkill(skillText({ sections: REQUIRED_SECTIONS.slice(1) }));
  assert.ok(missing.errors.includes('missing required section "Purpose"'));
  const empty = validateSkill(skillText({ emptySection: "Examples" }));
  assert.ok(empty.errors.includes('section "Examples" must contain content'));
  const duplicate = validateSkill(skillText({ sections: [...REQUIRED_SECTIONS, "Purpose"] }));
  assert.ok(duplicate.errors.includes('duplicate section "Purpose"'));
  const fencedHeading = skillText().replace(
    "## Purpose\nExample content for Purpose.",
    "```md\n## Purpose\nExample content for Purpose.\n```",
  );
  const fenced = validateSkill(fencedHeading);
  assert.ok(fenced.errors.includes('missing required section "Purpose"'));
});

test("discovers nested SKILL.md files and skips hidden/dependency folders", () => {
  const root = mkdtempSync(join(tmpdir(), "skill-validator-"));
  try {
    mkdirSync(join(root, "nested", "sample-skill"), { recursive: true });
    mkdirSync(join(root, "node_modules", "ignored"), { recursive: true });
    mkdirSync(join(root, ".hidden", "ignored"), { recursive: true });
    writeFileSync(join(root, "nested", "sample-skill", "SKILL.md"), skillText());
    writeFileSync(join(root, "node_modules", "ignored", "SKILL.md"), skillText());
    writeFileSync(join(root, ".hidden", "ignored", "SKILL.md"), skillText());
    const files = discoverSkillFiles(root);
    assert.equal(files.length, 1);
    const report = validateSkillDirectory(root);
    assert.equal(report.skills.length, 1);
    assert.deepEqual(report.skills[0].errors, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("directory validation reports duplicate skill names and missing root", () => {
  const root = mkdtempSync(join(tmpdir(), "skill-validator-"));
  try {
    assert.match(validateSkillDirectory(root).errors[0], /no SKILL.md/);
    for (const folder of ["one", "two"]) {
      mkdirSync(join(root, folder, "sample-skill"), { recursive: true });
      writeFileSync(join(root, folder, "sample-skill", "SKILL.md"), skillText());
    }
    const report = validateSkillDirectory(root);
    assert.ok(report.skills.some((skill) => skill.errors.some((error) => error.includes("duplicate skill name"))));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
  assert.match(validateSkillDirectory(join(root, "missing")).errors[0], /does not exist/);
});

test("all checked-in skills validate as a complete initial catalog", () => {
  const skillsDirectory = fileURLToPath(new URL("../../skills/", import.meta.url));
  const report = validateSkillDirectory(skillsDirectory);
  assert.equal(report.skills.length, 27);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.skills.flatMap((skill) => skill.errors), []);
});
