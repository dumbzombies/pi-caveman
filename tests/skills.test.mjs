import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const SKILLS = ["caveman", "ultracave", "megacave"];

for (const skillName of SKILLS) {
  test(`skill ${skillName} has valid SKILL.md and frontmatter`, () => {
    const skillPath = join("skills", skillName, "SKILL.md");
    assert.ok(existsSync(skillPath), `${skillPath} must exist`);
    const content = readFileSync(skillPath, "utf-8").replace(/\r\n/g, "\n");
    assert.match(content, /^---\nname:\s*\S+/, "must have frontmatter with name");
    assert.match(content, /\ndescription:\s*/, "must have frontmatter with description");
  });
}

test("package manifest points pi and omp extensions directly to existing files", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf-8"));
  for (const field of ["pi", "omp"]) {
    const entries = pkg[field]?.extensions;
    assert.ok(Array.isArray(entries) && entries.length > 0, `${field}.extensions must be non-empty`);
    for (const entry of entries) {
      assert.ok(statSync(resolve(entry)).isFile(), `${field}.extensions entry ${entry} must resolve to a file`);
    }
  }
});
