// Checks that the plugin's version is the newest release in CHANGELOG.md
// and the version SKILL.md states.
// Usage: node scripts/check-version.mjs        (prints the version)
import { readFileSync } from "node:fs";

const plugin = JSON.parse(readFileSync("plugins/deliver-epic/.claude-plugin/plugin.json", "utf8"));
const version = plugin.version;
const errors = [];

const changelog = readFileSync("CHANGELOG.md", "utf8");
const released = [...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)].map((m) => m[1]);
if (released[0] !== version) {
  errors.push(`CHANGELOG.md's newest release is ${released[0] ?? "missing"}, plugin.json says ${version}`);
}
if (!new RegExp(`^\\[${version.replace(/\./g, "\\.")}\\]: `, "m").test(changelog)) {
  errors.push(`CHANGELOG.md has no link for [${version}]`);
}

const skill = readFileSync("plugins/deliver-epic/skills/deliver-epic/SKILL.md", "utf8");
if (!skill.includes(`\`deliver-epic\` ${version}`)) {
  errors.push(`SKILL.md does not state version ${version}`);
}

if (errors.length) {
  for (const e of errors) console.error(`version: ${e}`);
  process.exit(1);
}
console.log(version);
