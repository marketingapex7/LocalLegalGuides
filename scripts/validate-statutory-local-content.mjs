import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) {
    fail(`Missing generated file: ${relativePath}`);
    return "";
  }
  return fs.readFileSync(absolutePath, "utf8");
}

function requireText(text, expected, label) {
  if (!text.includes(expected)) {
    fail(`${label}: missing "${expected}"`);
  }
}

function rejectText(text, rejected, label) {
  if (text.includes(rejected)) {
    fail(`${label}: still contains "${rejected}"`);
  }
}

function htmlFiles(directory) {
  const results = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      results.push(...htmlFiles(entryPath));
    } else if (entryPath.endsWith(".html")) {
      results.push(entryPath);
    }
  }
  return results;
}

const apex = read("dist/dui/apex-nc/index.html");
const columbia = read("dist/dui/columbia-mo/index.html");
const belleville = read("dist/dui/belleville-il/index.html");
const cary = read("dist/dui/cary-nc/index.html");
const leesSummit = read("dist/dui/lees-summit-mo/index.html");
const home = read("dist/index.html");
const redirects = read("dist/_redirects");

requireText(
  apex,
  "The 45-day period applies to the mailed-order procedure",
  "North Carolina civil-revocation distinction"
);
requireText(
  apex,
  "after the current offense but before or contemporaneously with sentencing",
  "North Carolina prior-conviction timing"
);

requireText(
  columbia,
  "For an over-limit action under RSMo 302.505",
  "Missouri over-limit hearing route"
);
requireText(
  columbia,
  "An alleged refusal follows a different route under RSMo 302.574",
  "Missouri refusal petition route"
);

requireText(
  belleville,
  "an otherwise eligible first offender may obtain an MDDP",
  "Illinois ordinary first-refusal MDDP guidance"
);
requireText(
  belleville,
  "request a judicial hearing within 90 days after the notice date",
  "Illinois judicial-hearing request period"
);
requireText(
  belleville,
  "The suspension still begins on day 46 unless the court rescinds it",
  "Illinois day-46 distinction"
);

rejectText(cary, "<dt>County of record</dt>", "Cary multi-county facts");
rejectText(leesSummit, "<dt>County of record</dt>", "Lee's Summit multi-county facts");

const forbiddenGeneratedClaims = [
  "the arrest location does not decide where you appear",
  "Nothing done at that counter is reported to the court",
  "asking the wrong one usually costs a week",
  "crossing a town line usually does not change the venue",
  "People in ",
  " routinely resolve one and assume the other followed",
  "period becomes 45 days",
  "revocation grows to 45 days",
  "only if it occurred within seven years",
  "A first offender who refused testing is not eligible for a monitoring device driving permit",
  "practical window is the 45 days before the suspension takes effect",
];

let jsonLdBlocks = 0;
for (const file of htmlFiles(dist)) {
  const html = fs.readFileSync(file, "utf8");
  const relative = path.relative(root, file);

  for (const rejected of forbiddenGeneratedClaims) {
    rejectText(html, rejected, relative);
  }

  rejectText(html, "__PAGE_LASTMOD__", relative);
  rejectText(html, "${", relative);

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    jsonLdBlocks += 1;
    try {
      JSON.parse(match[1]);
    } catch (error) {
      fail(`${relative}: invalid JSON-LD (${error.message})`);
    }
  }
}

if (jsonLdBlocks === 0) {
  fail("No JSON-LD blocks found");
}

for (const alias of ["/advertise", "/sponsor", "/sponsorship"]) {
  requireText(redirects, `${alias}/ /sponsorships/ 301`, `${alias} trailing-slash redirect`);
  requireText(redirects, `${alias} /sponsorships/ 301`, `${alias} redirect`);
}

requireText(home, '<a href="/sponsorships/">Sponsorships</a>', "Footer sponsorship discovery");
const header = home.split("</header>")[0] ?? "";
rejectText(header, 'href="/sponsorships/"', "Primary navigation sponsorship visibility");

if (!fs.existsSync(path.join(dist, "sponsorships", "index.html"))) {
  fail("Canonical sponsorship page was not generated");
}

if (failures.length > 0) {
  console.error(`Statutory/local content validation failed (${failures.length}):`);
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Statutory/local content validation passed: ${htmlFiles(dist).length} HTML files, ${jsonLdBlocks} JSON-LD blocks.`
);

