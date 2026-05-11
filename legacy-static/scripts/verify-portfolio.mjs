import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "style.css"), "utf8");
const js = readFileSync(join(root, "main.js"), "utf8");

const checks = [
  ["has home section", /id=["']home["']/.test(html)],
  ["has skills section", /id=["']skills["']/.test(html)],
  ["has internship section", /id=["']internship["']/.test(html)],
  ["has projects section", /id=["']projects["']/.test(html)],
  ["has education section", /id=["']education["']/.test(html)],
  ["has contact section", /id=["']contact["']/.test(html)],
  ["nav links internship", /href=["']#internship["']/.test(html)],
  ["nav links education", /href=["']#education["']/.test(html)],
  ["does not load Chart.js", !/chart\.js|new\s+Chart|skillRadar/i.test(html + js)],
  ["does not use legacy glass-card class", !/glass-card/.test(html)],
  ["does not use legacy bg-glow nodes", !/bg-glow|bg-grid/.test(html)],
  ["does not use skill percentages", !/\b\d{2,3}%/.test(html)],
  ["includes Zhejiang Hexin internship", /浙江核新同花顺/.test(html)],
  ["includes Southeast University", /东南大学/.test(html)],
  [
    "includes Nanjing University of Information Science and Technology",
    /南京信息工程大学/.test(html),
  ],
  ["includes GAGE project", /GAGE/.test(html)],
  ["includes PaiSmart project", /PaiSmart/.test(html)],
  ["includes MYDB project", /MYDB/.test(html)],
  ["does not keep GitHub placeholder", !/your-real-profile/.test(html)],
  [
    "external blank links use noopener",
    !/target=["']_blank["'](?![^>]*rel=["'][^"']*noopener[^"']*noreferrer)/.test(html),
  ],
  ["supports reduced motion", /prefers-reduced-motion:\s*reduce/.test(css)],
  ["uses refined neutral theme variable", /--(?:color-)?bg:\s*#f4f6f1/i.test(css)],
  ["uses restrained premium accent", /--accent:\s*#b7ff5c/i.test(css)],
  [
    "includes scroll progress interaction",
    /class=["']scroll-progress["']/.test(html) && /initScrollProgress/.test(js),
  ],
  ["includes premium hero visual", /class=["']hero-visual/.test(html)],
  [
    "includes dynamic ticker band",
    /class=["']ticker-band/.test(html) && /@keyframes\s+ticker/.test(css),
  ],
  [
    "does not use hand-drawn sticky note style",
    !/sticky-note|sketch-name|profile-doodle|hand-card/.test(html + css),
  ],
  ["main js does not initialize radar", !/initRadar|animateSkillBars/.test(js)],
  ["has focus-visible styles", /:focus-visible/.test(css)],
  ["uses reveal progressive enhancement", /reveal-ready/.test(css + js)],
  [
    "mobile uses compact navigation",
    /@media\s*\(max-width:\s*700px\)[\s\S]*\.nav-toggle[\s\S]*display:\s*inline-grid/.test(css),
  ],
  [
    "mobile stacks hero visual content",
    /@media\s*\(max-width:\s*700px\)[\s\S]*\.identity-block[\s\S]*grid-template-columns:\s*1fr/.test(
      css,
    ),
  ],
];

const failed = checks.filter(([, ok]) => !ok);

for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
}

if (failed.length > 0) {
  console.error(`\n${failed.length} verification check(s) failed.`);
  process.exit(1);
}

console.log("\nAll portfolio verification checks passed.");
