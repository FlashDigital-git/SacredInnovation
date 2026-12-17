/**
 * Copy guard for the home page.
 *
 * copy/home-source.txt is the text extracted straight from the client's PDF
 * ("Reliable Home Builder worldwide"). src/content/home.json is what the home
 * page renders. The client asked for that copy word for word, not one word
 * added and not one word left out, so this checks both directions, as
 * verify-guide-pages does:
 *
 *   1. Verbatim — every string in the JSON appears in the source, character
 *      for character (after whitespace is normalised).
 *   2. Order    — the strings appear in the same order as the source.
 *   3. Coverage — once every string is struck out of the source, nothing is
 *      left but the document's own field labels ("Meta title" …).
 *
 *   node scripts/verify-home.mjs
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const normalise = (s) =>
  s
    .replace(/^PAGES: \d+$/gm, "")
    .replace(/^===== PAGE \d+ =====$/gm, "")
    .replace(/​/g, "") // zero-width spaces inside the document's list markers
    .replace(/●/g, "") // bullet glyphs
    .replace(/ /g, " ")
    .replace(/\s+/g, " ")
    .trim();

/* The field labels at the top of the document are not page copy. */
const LABELS = ["Primary keyword", "Target audience", "Meta title", "Meta description"];

/** Every leaf string under a node, in document order, skipping "_" keys. */
function* leaves(node, path) {
  if (typeof node === "string") {
    yield [path, node];
    return;
  }
  if (Array.isArray(node)) {
    for (const [i, v] of node.entries()) yield* leaves(v, `${path}[${i}]`);
    return;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith("_")) continue;
      yield* leaves(v, `${path}.${k}`);
    }
  }
}

const content = JSON.parse(readFileSync(join(root, "src/content/home.json"), "utf8"));
const text = normalise(readFileSync(join(root, "copy/home-source.txt"), "utf8"));
const items = [...leaves(content, "home")].map(([path, value]) => [path, normalise(value)]).filter(([, value]) => value);

const failures = [];

// 1 + 2. Verbatim, and in source order.
let cursor = 0;
for (const [path, value] of items) {
  if (!text.includes(value)) {
    failures.push(`FAIL  ${path}\n      not in the PDF source: ${JSON.stringify(value.slice(0, 110))}`);
    continue;
  }
  const at = text.indexOf(value, cursor);
  if (at < 0) {
    failures.push(`FAIL  ${path}\n      out of order against the PDF source: ${JSON.stringify(value.slice(0, 110))}`);
    continue;
  }
  cursor = at + value.length;
}

// 3. Coverage: strike each string out once, longest first, so a short
// string can't consume part of a longer one that contains it.
let rest = text;
for (const [, value] of [...items].sort((a, b) => b[1].length - a[1].length)) {
  rest = rest.replace(value, "\u0000");
}
for (const chunk of rest.split("\u0000")) {
  let bit = chunk;
  for (const label of LABELS) bit = bit.split(label).join(" ");
  bit = bit.replace(/\s+/g, " ").trim();
  if (bit) failures.push(`FAIL  home\n      PDF copy not in home.json: ${JSON.stringify(bit.slice(0, 110))}`);
}

for (const f of failures) console.log(f);

if (failures.length) {
  console.error(`\n${failures.length} problem(s) across ${items.length} strings in src/content/home.json.`);
  process.exit(1);
}
console.log(
  `All ${items.length} strings in src/content/home.json appear verbatim and in order, and together they cover the whole PDF.`,
);
