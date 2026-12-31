import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { syncSkillTargets } from "../scripts/sync-skills.mjs";

const skill = `---\nname: sample-skill\ndescription: A sample skill for sync tests.\n---\n\n## Purpose\nExample.\n\n## When to use\nExample.\n\n## Inputs\nExample.\n\n## Outputs\nExample.\n\n## Workflow\nExample.\n\n## Rules\nExample.\n\n## Examples\nExample.\n\n## References\nExample.\n\n## Validation tests\nExample.\n`;

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "skill-sync-"));
  const sourceRoot = join(root, "skills");
  mkdirSync(join(sourceRoot, "sample-skill"), { recursive: true });
  writeFileSync(join(sourceRoot, "sample-skill", "SKILL.md"), skill);
  return { root, sourceRoot };
}

test("copies skills safely and is idempotent", () => {
  const { root, sourceRoot } = fixture();
  try {
    const target = join(root, ".agents", "skills");
    const first = syncSkillTargets({ sourceRoot, targets: [{ path: target }] });
    const second = syncSkillTargets({ sourceRoot, targets: [{ path: target }] });
    assert.equal(first.copiedFiles, 1);
    assert.equal(first.skillCount, 1);
    assert.equal(second.copiedFiles, 0);
    assert.equal(readFileSync(join(target, "sample-skill", "SKILL.md"), "utf8"), skill);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("preflights all destinations before copying when a target conflicts", () => {
  const { root, sourceRoot } = fixture();
  try {
    const safeTarget = join(root, ".agents", "skills");
    const conflictTarget = join(root, ".claude", "skills");
    mkdirSync(join(conflictTarget, "sample-skill"), { recursive: true });
    writeFileSync(join(conflictTarget, "sample-skill", "SKILL.md"), "user content");
    assert.throws(() => syncSkillTargets({ sourceRoot, targets: [{ path: safeTarget }, { path: conflictTarget }] }), /nothing was copied/);
    assert.throws(() => readFileSync(join(safeTarget, "sample-skill", "SKILL.md")));
    assert.equal(readFileSync(join(conflictTarget, "sample-skill", "SKILL.md"), "utf8"), "user content");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("rejects destinations outside the source repository", () => {
  const { root, sourceRoot } = fixture();
  try {
    assert.throws(() => syncSkillTargets({ sourceRoot, targets: [{ path: join(tmpdir(), "outside-skill-target") }] }), /escaped the repository/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
