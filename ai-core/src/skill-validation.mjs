import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

export const REQUIRED_SECTIONS = [
  "Purpose",
  "When to use",
  "Inputs",
  "Outputs",
  "Workflow",
  "Rules",
  "Examples",
  "References",
  "Validation tests",
];

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseFrontmatter(text, errors) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  if (lines[0]?.trim() !== "---") {
    errors.push("missing YAML frontmatter opening delimiter (---)");
    return { metadata: {}, body: text };
  }
  const end = lines.indexOf("---", 1);
  if (end < 0) {
    errors.push("missing YAML frontmatter closing delimiter (---)");
    return { metadata: {}, body: "" };
  }

  const metadata = {};
  for (let i = 1; i < end; i += 1) {
    const line = lines[i];
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const match = line.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*?)\s*$/);
    if (!match) {
      errors.push(`invalid frontmatter at line ${i + 1}; use single-line key: value fields`);
      continue;
    }
    const [, key, rawValue] = match;
    if (Object.hasOwn(metadata, key)) {
      errors.push(`duplicate frontmatter key "${key}"`);
      continue;
    }
    let value = rawValue;
    const startsQuoted = value.startsWith('"') || value.startsWith("'");
    const endsQuoted = value.endsWith('"') || value.endsWith("'");
    if (startsQuoted || endsQuoted) {
      if (!(value.startsWith('"') && value.endsWith('"')) && !(value.startsWith("'") && value.endsWith("'"))) {
        errors.push(`unmatched quote in frontmatter field "${key}"`);
        continue;
      }
      if (value.startsWith('"')) {
        try {
          value = JSON.parse(value);
          if (typeof value !== "string") throw new Error("not a string");
        } catch {
          errors.push(`invalid double-quoted string in frontmatter field "${key}"; use valid JSON string syntax`);
          continue;
        }
      } else {
        value = value.slice(1, -1).replaceAll("''", "'");
      }
    }
    if (!value.trim()) errors.push(`frontmatter "${key}" must not be empty`);
    metadata[key] = value;
  }
  return { metadata, body: lines.slice(end + 1).join("\n") };
}

function validateSections(body, errors) {
  const lines = body.split(/\r?\n/);
  let fence = null;
  const visibleBody = lines.map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (!fence && marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      return "";
    }
    if (fence) {
      const close = line.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === fence.char && close[1].length >= fence.length) fence = null;
      return "";
    }
    return line;
  }).join("\n");
  const headings = [...visibleBody.matchAll(/^##\s+(.+?)\s*#*\s*$/gm)];
  const byName = new Map();
  for (let i = 0; i < headings.length; i += 1) {
    const title = headings[i][1].trim();
    const key = title.toLowerCase();
    const nextStart = headings[i + 1]?.index ?? visibleBody.length;
    const content = visibleBody.slice(headings[i].index + headings[i][0].length, nextStart).trim();
    if (!byName.has(key)) byName.set(key, []);
    byName.get(key).push(content);
  }

  for (const section of REQUIRED_SECTIONS) {
    const found = byName.get(section.toLowerCase()) ?? [];
    if (found.length === 0) errors.push(`missing required section "${section}"`);
    else if (found.length > 1) errors.push(`duplicate section "${section}"`);
    else if (!found[0]) errors.push(`section "${section}" must contain content`);
  }
}

/** Validate skill Markdown. `directoryName` should be the containing skill folder. */
export function validateSkill(text, { filePath = "SKILL.md", directoryName } = {}) {
  const errors = [];
  const { metadata, body } = parseFrontmatter(String(text), errors);
  const name = metadata.name;
  const description = metadata.description;

  if (!name) errors.push('missing required frontmatter field "name"');
  else {
    if (!KEBAB_CASE.test(name)) errors.push('frontmatter "name" must use lowercase kebab-case');
    if (directoryName && name !== directoryName) errors.push(`skill name "${name}" must match its directory "${directoryName}"`);
  }
  if (!description) errors.push('missing required frontmatter field "description"');

  validateSections(body, errors);
  return { filePath, name: name ?? null, errors };
}

/** Find all `SKILL.md` files, skipping hidden and dependency/build directories. */
export function discoverSkillFiles(rootDirectory) {
  const root = resolve(rootDirectory);
  const results = [];
  function visit(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || ["node_modules", "dist", "build"].includes(entry.name)) continue;
      const fullPath = join(directory, entry.name);
      if (entry.isDirectory()) visit(fullPath);
      else if (entry.isFile() && entry.name === "SKILL.md") results.push(fullPath);
    }
  }
  visit(root);
  return results.sort();
}

/** Validate all skills found under a directory. */
export function validateSkillDirectory(rootDirectory) {
  const root = resolve(rootDirectory);
  const errors = [];
  let rootStat;
  try {
    rootStat = statSync(root, { throwIfNoEntry: false });
  } catch (error) {
    return { root, skills: [], errors: [`cannot inspect skill directory ${root}: ${error.message}`] };
  }
  if (!rootStat) return { root, skills: [], errors: [`skill directory does not exist: ${root}`] };
  if (!rootStat.isDirectory()) return { root, skills: [], errors: [`skill path is not a directory: ${root}`] };

  let paths;
  try {
    paths = discoverSkillFiles(root);
  } catch (error) {
    return { root, skills: [], errors: [`cannot scan skill directory ${root}: ${error.message}`] };
  }
  if (paths.length === 0) errors.push(`no SKILL.md files found under ${root}`);
  const names = new Map();
  const skills = paths.map((filePath) => {
    const directoryName = relative(root, filePath).split(/[\\/]/).slice(-2, -1)[0];
    let result;
    try {
      result = validateSkill(readFileSync(filePath, "utf8"), { filePath, directoryName });
    } catch (error) {
      result = { filePath, name: null, errors: [`could not read skill: ${error.message}`] };
    }
    if (result.name) {
      if (names.has(result.name)) result.errors.push(`duplicate skill name also used by ${names.get(result.name)}`);
      else names.set(result.name, relative(root, filePath));
    }
    return result;
  });
  return { root, skills, errors };
}
