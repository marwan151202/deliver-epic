// Checks every relative link in the repo's tracked markdown files:
// the file must exist, and a #fragment must match a heading in it.
// Usage: node scripts/check-links.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

const files = execFileSync("git", ["ls-files", "*.md"], { encoding: "utf8" })
  .split("\n")
  .filter(Boolean);

// GitHub's heading anchors: lower case, punctuation dropped, spaces to hyphens,
// and -1, -2 ... for repeated headings.
function anchorsOf(path) {
  const seen = new Map();
  const anchors = new Set();
  let inFence = false;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^#{1,6}\s+(.*?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const base = m[1]
      .replace(/`/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    anchors.add(n === 0 ? base : `${base}-${n}`);
  }
  return anchors;
}

let broken = 0;
for (const file of files) {
  let text = readFileSync(file, "utf8");
  // Links inside code are examples, not links.
  text = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // http:, mailto: ...
    const [pathPart, fragment] = target.split("#");
    const resolved = pathPart ? normalize(join(dirname(file), decodeURI(pathPart))) : file;
    if (!existsSync(resolved)) {
      console.log(`broken: ${file} -> ${target} (no such file)`);
      broken++;
      continue;
    }
    if (fragment && resolved.endsWith(".md") && statSync(resolved).isFile()) {
      if (!anchorsOf(resolved).has(fragment.toLowerCase())) {
        console.log(`broken: ${file} -> ${target} (no heading #${fragment})`);
        broken++;
      }
    }
  }
}
console.log(broken ? `${broken} broken link(s)` : `ok: links in ${files.length} files`);
process.exit(broken ? 1 : 0);
