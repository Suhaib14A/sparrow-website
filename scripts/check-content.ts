/** Checks the writing rules for service pages and lists unfilled placeholders. */
import { cal } from "../src/config/cal";
import { clinic, isFilled } from "../src/config/clinic";
import { services } from "../src/data/services";

const problems: string[] = [];
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const banned =
  /—|\bbest (surgeon|doctor|clinic|hospital)|number one|no\. ?1\b|100%|painless|guarantee|\bcured\b|discount|success rate|\d+ ?%|₹|\bRs\b/i;

const slugs = new Set(services.map((s) => s.slug));
if (slugs.size !== services.length) problems.push("Two services share a slug");
if (new Set(services.map((s) => s.meta)).size !== services.length) problems.push("Two services share a meta description");

for (const s of services) {
  const body = [s.what.text, s.when, s.visit, s.options.text].map(words).reduce((a, b) => a + b);
  const total = body + s.faq.map((f) => words(f.q) + words(f.a)).reduce((a, b) => a + b);
  console.log(`${s.slug}: ${body} words, ${total} with questions, description ${s.meta.length}`);
  if (body < 200 || total > 350) problems.push(`${s.slug}: must be 200 to 350 words`);
  if (s.meta.length >= 160) problems.push(`${s.slug}: meta description is too long`);
  if (s.faq.length < 4 || s.faq.length > 6) problems.push(`${s.slug}: needs 4 to 6 questions`);
  for (const r of s.related) if (!slugs.has(r) || r === s.slug) problems.push(`${s.slug}: bad related link ${r}`);
  const hit = JSON.stringify(s).match(banned);
  if (hit) problems.push(`${s.slug}: wording not allowed: "${hit[0]}"`);
}

const unfilled = Object.entries({ ...clinic, clinicVisitCalLink: cal.clinic.calLink })
  .filter(([, value]) => typeof value === "string" && !isFilled(value))
  .map(([key, value]) => `${key}: ${value}`);
if (clinic.siteUrl.endsWith(".example")) unfilled.push("siteUrl: filled in by Vercel when it builds; on another host, type it in");
if (!clinic.hoursSchema.length) unfilled.push("hoursSchema: empty");
if (!clinic.sameAs.length) unfilled.push("sameAs: empty");
console.log(`\nStill to fill in (${unfilled.length}):\n  ${unfilled.join("\n  ")}`);

if (problems.length) {
  console.error(`\nProblems:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("\nContent rules: OK");
