import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function readIfExists(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

function collectText(dir) {
  if (!existsSync(dir)) return "";
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const fullPath = join(entry.parentPath || entry.path, entry.name);
      return readIfExists(fullPath);
    })
    .join("\n");
}

const srcText = collectText(join(root, "src"));
const publicText = collectText(join(root, "public"));
const allText = `${srcText}\n${publicText}`;

const checks = [
  // Identity
  ["uses personal name", /单文杰/.test(allText)],
  ["uses correct positioning", /AI Agent|JAVA 后端/.test(allText)],
  ["uses NLP department", /NLP 部门/.test(allText)],

  // Education
  ["includes Southeast University", /东南大学/.test(allText)],
  ["includes NUIST", /南京信息工程大学/.test(allText)],

  // Internship
  ["includes internship company", /浙江核新同花顺/.test(allText)],

  // Contact
  ["uses correct email", /shanwenjie2333@163\.com/.test(allText)],

  // Projects - must exist
  ["includes 通用AI评估和计量引擎", /通用AI评估和计量引擎/.test(allText)],
  ["includes 金融助手长期记忆服务", /金融助手长期记忆服务/.test(allText)],
  ["includes Ksmart", /Ksmart/.test(allText)],
  ["includes MYDB", /MYDB/.test(allText)],

  // AI evaluation engine technical depth
  ["evaluation engine includes AgentRuntime", /AgentRuntime/.test(allText)],
  ["evaluation engine includes BenchmarkKit", /BenchmarkKit/.test(allText)],
  ["evaluation engine includes SWE-bench Pro", /SWE-bench Pro/.test(allText)],
  ["evaluation engine includes TerminalBench 2.0", /TerminalBench 2\.0/.test(allText)],
  ["evaluation engine includes ForecastBench", /ForecastBench/.test(allText)],

  // Financial Memory technical depth
  ["Financial Memory includes mem0", /mem0/.test(allText)],
  ["Financial Memory includes prepareTurn", /prepareTurn/.test(allText)],
  ["Financial Memory includes SQLite sidecar", /SQLite sidecar/.test(allText)],

  // Ksmart technical depth
  ["Ksmart includes Spring Security", /Spring Security/.test(allText)],
  ["Ksmart includes JWT", /JWT/.test(allText)],
  ["Ksmart includes RBAC", /RBAC/.test(allText)],
  ["Ksmart includes SSE", /SSE/.test(allText)],

  // MYDB technical depth
  ["MYDB includes DataManager", /DataManager/.test(allText)],
  ["MYDB includes 120ms", /120ms/.test(allText)],
  ["MYDB includes 1ms", /1ms/.test(allText)],

  // Negative checks
  ["does not show LuN3cy", !/LuN3cy/i.test(allText)],
  ["does not keep template person names", !/Lorant|Once UI Demo|Jane Doe|John Doe/i.test(allText)],
  ["does not use PaiSmart publicly", !/PaiSmart/.test(srcText)],
  ["does not expose GAGE as public project name", !/title:\s*"GAGE"|>GAGE<|GAGE\s*[—、-]/.test(allText)],
  [
    "does not use skill percentages",
    !/(?:skill|proficiency|mastery|level)\s*:?\s*\d{2,3}%/i.test(allText),
  ],
  ["does not mention Chart.js", !/chart\.js|echarts|radar/i.test(allText)],

  // MDX pages exist
  [
    "has evaluation engine MDX page",
    existsSync(join(root, "src", "app", "work", "projects", "gage.mdx")),
  ],
  [
    "has Financial Memory MDX page",
    existsSync(join(root, "src", "app", "work", "projects", "financial-memory.mdx")),
  ],
  ["has Ksmart MDX page", existsSync(join(root, "src", "app", "work", "projects", "ksmart.mdx"))],
  ["has MYDB MDX page", existsSync(join(root, "src", "app", "work", "projects", "mydb.mdx"))],
  [
    "does not have PaiSmart MDX page",
    !existsSync(join(root, "src", "app", "work", "projects", "paismart.mdx")),
  ],

  // Resume PDF
  [
    "resume PDF exists",
    existsSync(join(root, "public", "resume", "shan-wenjie-resume.pdf")),
  ],
  [
    "site links to resume PDF",
    /\/resume\/shan-wenjie-resume\.pdf/.test(srcText),
  ],

  // Audio constraints
  [
    "ambient audio uses only local mp3",
    !/https?:/.test((srcText.match(/AUDIO_SRC\s*=\s*["']([^"']+)["']/) || [])[1] || ""),
  ],
  [
    "no autoplay attribute",
    !/autoPlay/.test(allText),
  ],
  [
    "no remote audio sources",
    !/src\s*=\s*["']https?:\/\/.*\.(mp3|wav|ogg)/.test(srcText),
  ],
  [
    "no third-party music components",
    !/spotify|soundcloud|apple-music|youtube/.test(allText),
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

console.log("\nAll Magic Portfolio content checks passed.");
