import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const checks = [
  {
    route: "personal-injury/columbia-mo/index.html",
    required: [
      "Columbia car accident records, commercial vehicles, and Boone County claims.",
      "commercial truck",
      'href="/personal-injury/"',
      'href="/clusters/boone-county-columbia-mo/"',
    ],
  },
  {
    route: "dui/wilmington-nc/index.html",
    required: [
      "Wilmington DWI records and New Hanover County court questions.",
      "New Hanover County",
      'href="/dui/"',
      'href="/clusters/new-hanover-coastal-nc/"',
    ],
  },
  {
    route: "dui/columbia-mo/index.html",
    required: [
      "Columbia DWI lawyer questions, court records, and Missouri license timing.",
      "Department of Revenue",
      'href="/dui/"',
      'href="/clusters/boone-county-columbia-mo/"',
    ],
  },
];

const failures = [];

for (const check of checks) {
  const filePath = path.join(process.cwd(), "dist", ...check.route.split("/"));
  let html;

  try {
    html = await readFile(filePath, "utf8");
  } catch (error) {
    failures.push(`${check.route}: could not read generated page (${error.message})`);
    continue;
  }

  for (const expected of check.required) {
    if (!html.includes(expected)) {
      failures.push(`${check.route}: missing ${JSON.stringify(expected)}`);
    }
  }
}

if (failures.length) {
  console.error("DataForSEO refresh validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`DataForSEO refresh validation passed across ${checks.length} generated pages.`);
