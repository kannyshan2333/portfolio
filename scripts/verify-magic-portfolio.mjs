import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function readIfExists(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

function collectText(dir) {
  if (!existsSync(dir)) return "";

  let text = "";
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      text += `\n${collectText(fullPath)}`;
    } else if (entry.isFile()) {
      text += `\n${readIfExists(fullPath)}`;
    }
  }
  return text;
}

const srcText = collectText(join(root, "src"));
const publicText = collectText(join(root, "public"));
const allText = `${srcText}\n${publicText}`;

const publicFacingFiles = [
  "src/resources/content.tsx",
  "src/components/Header.tsx",
  "src/components/ProjectCard.tsx",
  "src/app/about/page.tsx",
  "src/app/work/page.tsx",
  "src/app/work/[slug]/page.tsx",
  "src/utils/formatDate.ts",
  "src/app/work/projects/gage.mdx",
  "src/app/work/projects/hithinking-cli.mdx",
  "src/app/work/projects/ksmart.mdx",
  "src/app/work/projects/mydb.mdx",
];

const publicFacingText = publicFacingFiles
  .map((file) => readIfExists(join(root, file)))
  .join("\n");

const forbiddenTemplatePatterns = [
  /label:\s*"Home"/,
  /label:\s*"About"/,
  /label:\s*"Work"/,
  /label:\s*"Contact"/,
  /name:\s*"Email"/,
  /name:\s*"Phone"/,
  /name:\s*"Resume"/,
  /title:\s*"Blog"/,
  /title:\s*"Gallery"/,
  /title:\s*"Profile"/,
  /title:\s*"Internship"/,
  /title:\s*"Education"/,
  /title:\s*"Skills"/,
  /title:\s*"Projects\s*[—-]/,
  /## Overview/,
  /## My Role/,
  /## Architecture/,
  /## Highlights/,
  /## Tech Stack/,
  /## Outcome/,
  /Selected work/,
  /Read case study/,
  /View project/,
  /Related projects/,
  /Nanjing, China/,
  /Schedule a call/,
  /just now/,
  /\b\d+(?:y|mo|d|h|m) ago\b/,
  /Independent Project/,
  /Internship Project/,
];

const checks = [
  ["uses personal name", /单文杰/.test(allText)],
  ["uses current positioning", /后端开发/.test(allText)],
  ["does not use old role wording", !/Java 后端开发实习生 \/ AI Agent 开发|JAVA 后端开发实习生 \/ AI Agent 开发|后端开发实习生 \/ AI Agent 开发/.test(allText)],
  ["uses portfolio domain", /https:\/\/kanny\.click/.test(allText)],

  ["includes Southeast University", /东南大学/.test(allText)],
  ["includes NUIST", /南京信息工程大学/.test(allText)],
  ["includes internship company", /浙江核新同花顺网络信息股份有限公司/.test(allText)],
  ["includes NLP department", /NLP 部门/.test(allText)],

  ["uses correct email", /shanwenjie2333@163\.com/.test(allText)],
  ["uses correct phone", /15962018227/.test(allText)],
  ["resume PDF exists", existsSync(join(root, "public", "resume", "shan-wenjie-resume.pdf"))],
  ["site links to resume PDF", /\/resume\/shan-wenjie-resume\.pdf/.test(srcText)],

  ["includes evaluation engine", /通用AI评估和计量引擎/.test(allText)],
  ["includes HiThinking CLI", /HiThinking CLI/.test(allText)],
  ["includes Ksmart", /Ksmart/.test(allText)],
  ["includes MYDB", /MYDB/.test(allText)],
  [
    "does not include old financial memory project",
    !/金融助手长期记忆服务|financial-memory|mem0|prepareTurn|commitTurn|SQLite sidecar|typed memory/.test(allText),
  ],

  ["evaluation engine includes AgentRuntime", /AgentRuntime/.test(allText)],
  ["evaluation engine includes TrialManager", /TrialManager/.test(allText)],
  ["evaluation engine includes External Harness", /External Harness/.test(allText)],
  ["evaluation engine includes TerminalBench 2.0", /TerminalBench 2\.0/.test(allText)],
  ["evaluation engine includes pass@k", /pass@k/.test(allText)],

  ["HiThinking CLI includes MemoryManager", /MemoryManager/.test(allText)],
  ["HiThinking CLI includes LongTermMemory", /LongTermMemory/.test(allText)],
  ["HiThinking CLI includes ConversationMemory", /ConversationMemory/.test(allText)],
  ["HiThinking CLI includes save_memory", /save_memory/.test(allText)],
  ["HiThinking CLI includes project and global scope", /project/.test(allText) && /global/.test(allText)],

  ["Ksmart includes Spring Security", /Spring Security/.test(allText)],
  ["Ksmart includes JWT", /JWT/.test(allText)],
  ["Ksmart includes RBAC", /RBAC/.test(allText)],
  ["Ksmart includes Redis Bitmap", /Redis Bitmap/.test(allText)],
  ["Ksmart includes SSE", /SSE/.test(allText)],

  ["MYDB includes DataManager", /DataManager/.test(allText)],
  ["MYDB includes PageCache", /PageCache/.test(allText)],
  ["MYDB includes WAL", /WAL/.test(allText)],
  ["MYDB includes 120ms", /120ms/.test(allText)],
  ["MYDB includes 1ms", /1ms/.test(allText)],

  ["navigation and UI labels are Chinese", /label: "首页"/.test(allText) && /label: "关于"/.test(allText) && /label: "项目"/.test(allText)],
  ["about sections are Chinese", /title: "个人简介"/.test(allText) && /title: "实习经历"/.test(allText) && /title: "教育经历"/.test(allText) && /title: "技术能力"/.test(allText)],
  ["skills are grouped into backend and AI Agent categories", /title: "传统后端"/.test(allText) && /title: "AI Agent \/ AI 应用工程化"/.test(allText)],
  ["project detail headings are Chinese", /## 项目背景/.test(allText) && /## 我的职责/.test(allText) && /## 技术栈/.test(allText)],
  ["project detail pages do not use interview talking-point sections", !/## 可聊点|面试里|可以深入聊|适合展开聊/.test(allText)],
  ["project cards use Chinese actions", /查看详情/.test(allText) && /访问项目/.test(allText)],
  ["project detail page uses Chinese labels", /相关项目/.test(allText) && /项目封面/.test(allText)],
  ["html language is Chinese", /lang="zh-CN"/.test(allText)],
  [
    "no visible English template labels remain",
    forbiddenTemplatePatterns.every((pattern) => !pattern.test(publicFacingText)),
  ],

  ["does not show LuN3cy", !/LuN3cy/i.test(allText)],
  ["does not keep template person names", !/Lorant|Once UI Demo|Jane Doe|John Doe/i.test(allText)],
  ["does not use PaiSmart publicly", !/PaiSmart/.test(srcText)],
  ["does not expose GAGE as public project name", !/title:\s*"GAGE"|>GAGE<|GAGE\s*[—-]/.test(allText)],
  [
    "does not use skill percentages",
    !/(?:skill|proficiency|mastery|level)\s*:?\s*\d{2,3}%/i.test(allText),
  ],
  ["does not mention Chart.js", !/chart\.js|echarts|radar/i.test(allText)],

  ["has evaluation engine MDX page", existsSync(join(root, "src", "app", "work", "projects", "gage.mdx"))],
  [
    "has HiThinking CLI MDX page",
    existsSync(join(root, "src", "app", "work", "projects", "hithinking-cli.mdx")),
  ],
  [
    "does not have Financial Memory MDX page",
    !existsSync(join(root, "src", "app", "work", "projects", "financial-memory.mdx")),
  ],
  ["has Ksmart MDX page", existsSync(join(root, "src", "app", "work", "projects", "ksmart.mdx"))],
  ["has MYDB MDX page", existsSync(join(root, "src", "app", "work", "projects", "mydb.mdx"))],
  ["does not have PaiSmart MDX page", !existsSync(join(root, "src", "app", "work", "projects", "paismart.mdx"))],

  ["does not include ambient audio component", !/AmbientAudio|AUDIO_SRC|focus-loop|background music/i.test(allText)],
  ["no audio element", !/<audio\b/i.test(srcText)],
  ["no autoplay attribute", !/autoPlay/.test(allText)],
  ["no remote audio sources", !/src\s*=\s*["']https?:\/\/.*\.(mp3|wav|ogg)/.test(srcText)],
  ["no third-party music components", !/spotify|soundcloud|apple-music|youtube/.test(allText)],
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
