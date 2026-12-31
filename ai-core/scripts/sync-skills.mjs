import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { validateSkillDirectory } from "../src/skill-validation.mjs";

export const SKILL_TARGETS = Object.freeze({
  codex: ".agents/skills",
  opencode: ".opencode/skills",
  claude: ".claude/skills",
  cursor: ".cursor/skills",
});

function sourceFiles(sourceRoot) {
  const report = validateSkillDirectory(sourceRoot);
  const errors = [...report.errors, ...report.skills.flatMap((skill) => skill.errors.map((error) => `${skill.filePath}: ${error}`))];
  if (errors.length) throw new Error(`source skills are invalid:\n${errors.join("\n")}`);
  const skillDirs = [...new Set(report.skills.map((skill) => dirname(skill.filePath)))];
  const files = [];
  function visit(skillRoot, directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = join(directory, entry.name);
      if (entry.isSymbolicLink()) throw new Error(`skill symlinks are not copied: ${full}`);
      if (entry.isDirectory()) visit(skillRoot, full);
      else if (entry.isFile()) files.push({ sourcePath: full, skillRoot, relativePath: relative(sourceRoot, full) });
    }
  }
  for (const skillDir of skillDirs) visit(skillDir, skillDir);
  return files;
}

function assertNoSymlinkPath(path, targetRoot, repositoryRoot) {
  const targetRelative = relative(targetRoot, path);
  if (targetRelative.startsWith(`..${sep}`) || targetRelative === ".." || isAbsolute(targetRelative)) throw new Error(`target escaped its configured directory: ${path}`);
  const repoRelative = relative(repositoryRoot, path);
  if (repoRelative.startsWith(`..${sep}`) || repoRelative === ".." || isAbsolute(repoRelative)) throw new Error(`target escaped the repository: ${path}`);
  const parts = repoRelative ? repoRelative.split(sep) : [];
  let current = repositoryRoot;
  for (const part of parts) {
    current = join(current, part);
    if (existsSync(current) && lstatSync(current).isSymbolicLink()) throw new Error(`refusing to write through a symlink: ${current}`);
  }
  const rootRelative = relative(repositoryRoot, targetRoot);
  if (rootRelative.startsWith(`..${sep}`) || rootRelative === ".." || isAbsolute(rootRelative)) throw new Error(`target escaped the repository: ${targetRoot}`);
}

/** Preflight all targets, then copy without overwriting conflicting files. */
export function syncSkillTargets({ sourceRoot, targets }) {
  if (!Array.isArray(targets) || targets.length === 0) throw new TypeError("targets must be a non-empty array");
  const sourceRootPath = resolve(sourceRoot);
  const repositoryRoot = resolve(dirname(sourceRootPath));
  const files = sourceFiles(sourceRootPath);
  const plan = [];
  const conflicts = [];

  for (const target of targets) {
    const targetRoot = resolve(target.path);
    const rootRelative = relative(repositoryRoot, targetRoot);
    if (rootRelative.startsWith(`..${sep}`) || rootRelative === ".." || isAbsolute(rootRelative)) throw new Error(`target escaped the repository: ${targetRoot}`);
    assertNoSymlinkPath(targetRoot, targetRoot, repositoryRoot);
    for (const file of files) {
      const destination = resolve(targetRoot, file.relativePath);
      assertNoSymlinkPath(destination, targetRoot, repositoryRoot);
      const bytes = readFileSync(file.sourcePath);
      if (existsSync(destination)) {
        if (!readFileSync(destination).equals(bytes)) conflicts.push(destination);
        continue;
      }
      plan.push({ destination, bytes });
    }
  }
  if (conflicts.length) throw new Error(`skill sync conflicts; nothing was copied:\n${conflicts.join("\n")}`);

  let copied = 0;
  for (const item of plan) {
    mkdirSync(dirname(item.destination), { recursive: true });
    try {
      writeFileSync(item.destination, item.bytes, { flag: "wx" });
      copied += 1;
    } catch (error) {
      if (error.code !== "EEXIST" || !readFileSync(item.destination).equals(item.bytes)) throw error;
    }
  }
  return { copiedFiles: copied, targetCount: targets.length, skillCount: files.filter((file) => file.relativePath.endsWith("SKILL.md")).length };
}

const thisFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === thisFile) {
  const targetName = process.argv[2];
  if (!targetName || targetName === "-h" || targetName === "--help") {
    console.log("Usage: node ai-core/scripts/sync-skills.mjs <codex|opencode|claude|cursor|all>");
    process.exitCode = targetName ? 0 : 2;
  } else {
    const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
    const sourceRoot = join(repoRoot, "skills");
    const names = targetName === "all" ? Object.keys(SKILL_TARGETS) : [targetName];
    const unknown = names.filter((name) => !SKILL_TARGETS[name]);
    if (unknown.length) {
      console.error(`Unknown target: ${unknown.join(", ")}`);
      process.exitCode = 2;
    } else {
      try {
        const targets = names.map((name) => ({ name, path: join(repoRoot, SKILL_TARGETS[name]) }));
        const result = syncSkillTargets({ sourceRoot, targets });
        console.log(`Copied ${result.copiedFiles} files for ${result.skillCount} skills to ${result.targetCount} target(s).`);
      } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
      }
    }
  }
}
