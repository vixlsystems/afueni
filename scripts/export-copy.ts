/**
 * Exports every piece of site copy (EN + PT) to _copy-review.md as flat
 * `key → EN / PT` pairs, for external review/humanization. The keys map
 * 1:1 back onto lib/i18n/en.ts, lib/i18n/pt.ts and content/insights.ts,
 * so a returned file in the same format can be applied mechanically.
 *
 * Run: node scripts/export-copy.ts
 */
import { writeFileSync } from "node:fs";
import { en } from "../lib/i18n/en.ts";
import { pt } from "../lib/i18n/pt.ts";
import { articles } from "../content/insights.ts";

type Tree = Record<string, unknown>;

const lines: string[] = [];

function walk(enNode: unknown, ptNode: unknown, path: string) {
  if (typeof enNode === "string") {
    lines.push(`### ${path}`, `- EN: ${enNode}`, `- PT: ${typeof ptNode === "string" ? ptNode : "(missing)"}`, "");
    return;
  }
  if (Array.isArray(enNode)) {
    enNode.forEach((item, i) => walk(item, (ptNode as unknown[])?.[i], `${path}[${i}]`));
    return;
  }
  if (enNode && typeof enNode === "object") {
    for (const key of Object.keys(enNode as Tree)) {
      walk((enNode as Tree)[key], (ptNode as Tree)?.[key], path ? `${path}.${key}` : key);
    }
  }
}

lines.push(
  "# AFUENI — Complete Website Copy (for humanization review)",
  "",
  "**Instructions for the rewriter:**",
  "",
  "1. Keep every `### key` heading and the `- EN:` / `- PT:` structure exactly as-is — only rewrite the text after `EN:` and `PT:`. The keys are how the rewritten copy gets mapped back into the codebase.",
  "2. Rewrite BOTH languages. Portuguese should read as natural, professional Portuguese as used in Angola (European-Portuguese conventions), not a literal translation of the English.",
  "3. Keep roughly the same length as the original — this copy sits in a finished layout.",
  "4. Voice (from the client's brand blueprint): clear, confident, professional, human, outcome-focused. No jargon, no corporate buzzwords.",
  "5. Do not change brand terms: AFUENI, AFUENI Academy, FILDA, the tagline structure, or programme/service names unless clearly improving them.",
  "6. Do not invent facts, statistics, testimonials, or names.",
  "",
  "---",
  "",
  "## Part 1 — Interface & page copy",
  ""
);

walk(en as unknown, pt as unknown, "");

lines.push("---", "", "## Part 2 — Insights articles", "");
for (const article of articles) {
  for (const locale of ["en", "pt"] as const) {
    const c = article.content[locale];
    const p = `article.${article.slug}.${locale}`;
    const pairs: Array<[string, string]> = [
      ["title", c.title],
      ["excerpt", c.excerpt],
      ["category", c.category],
      ["intro", c.intro],
      ...c.sections.flatMap((s, i): Array<[string, string]> => [
        [`sections[${i}].heading`, s.heading],
        [`sections[${i}].body`, s.body],
      ]),
      ["closing", c.closing],
    ];
    for (const [key, value] of pairs) {
      lines.push(`### ${p}.${key}`, `- ${locale.toUpperCase()}: ${value}`, "");
    }
  }
}

writeFileSync(new URL("../_copy-review.md", import.meta.url), lines.join("\n"), "utf8");
console.log(`Wrote _copy-review.md (${lines.length} lines)`);
