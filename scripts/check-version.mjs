// Checks that a plugin's version is the newest release in its changelog
// and the version its SKILL.md states.
// Usage: node scripts/check-version.mjs [plugin]        (prints the version)
// The plugin defaults to deliver-epic.
import { readFileSync } from "node:fs";

const PLUGINS = {
  "deliver-epic": { changelog: "CHANGELOG.md" },
  "deliver-requirements": { changelog: "plugins/deliver-requirements/CHANGELOG.md" },
};

const name = process.argv[2] ?? "deliver-epic";
const config = PLUGINS[name];
if (!config) {
  console.error(`version: unknown plugin ${name}; known: ${Object.keys(PLUGINS).join(", ")}`);
  process.exit(1);
}

const plugin = JSON.parse(readFileSync(`plugins/${name}/.claude-plugin/plugin.json`, "utf8"));
const version = plugin.version;
const errors = [];

const changelog = readFileSync(config.changelog, "utf8");
const released = [...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)].map((m) => m[1]);
if (released[0] !== version) {
  errors.push(`${config.changelog}'s newest release is ${released[0] ?? "missing"}, plugin.json says ${version}`);
}
if (!new RegExp(`^\\[${version.replace(/\./g, "\\.")}\\]: `, "m").test(changelog)) {
  errors.push(`${config.changelog} has no link for [${version}]`);
}

const skill = readFileSync(`plugins/${name}/skills/${name}/SKILL.md`, "utf8");
if (!skill.includes(`\`${name}\` ${version}`)) {
  errors.push(`${name}'s SKILL.md does not state version ${version}`);
}

if (errors.length) {
  for (const e of errors) console.error(`version: ${e}`);
  process.exit(1);
}
console.log(version);
