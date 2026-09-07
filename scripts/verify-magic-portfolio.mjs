import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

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

function findConstObject(sourceFile, constName) {
  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === constName &&
        declaration.initializer &&
        ts.isObjectLiteralExpression(declaration.initializer)
      ) {
        return declaration.initializer;
      }
    }
  }
  return undefined;
}

function getPropertyInitializer(object, propertyName) {
  if (!object || !ts.isObjectLiteralExpression(object)) return undefined;
  const property = object.properties.find(
    (candidate) =>
      ts.isPropertyAssignment(candidate) &&
      ((ts.isIdentifier(candidate.name) && candidate.name.text === propertyName) ||
        (ts.isStringLiteralLike(candidate.name) && candidate.name.text === propertyName)),
  );
  return property?.initializer;
}

function getObjectProperty(object, propertyName) {
  const initializer = getPropertyInitializer(object, propertyName);
  return initializer && ts.isObjectLiteralExpression(initializer) ? initializer : undefined;
}

function getObjectArrayProperty(object, propertyName) {
  const initializer = getPropertyInitializer(object, propertyName);
  if (!initializer || !ts.isArrayLiteralExpression(initializer)) return [];
  return initializer.elements.filter(ts.isObjectLiteralExpression);
}

function getPropertyText(sourceFile, object, propertyName) {
  const initializer = getPropertyInitializer(object, propertyName);
  if (!initializer) return "";
  return ts.isStringLiteralLike(initializer) ? initializer.text : initializer.getText(sourceFile);
}

const srcText = collectText(join(root, "src"));
const publicText = collectText(join(root, "public"));
const allText = `${srcText}\n${publicText}`;
const contentText = readIfExists(join(root, "src", "resources", "content.tsx"));
const projectsComponentText = readIfExists(
  join(root, "src", "components", "work", "Projects.tsx"),
);
const evaluationEngineText = readIfExists(
  join(root, "src", "app", "work", "projects", "gage.mdx"),
);
const stockbuddyText = readIfExists(
  join(root, "src", "app", "work", "projects", "stockbuddy.mdx"),
);
const financialMemoryText = readIfExists(
  join(root, "src", "app", "work", "projects", "financial-memory.mdx"),
);
const ksmartText = readIfExists(
  join(root, "src", "app", "work", "projects", "ksmart.mdx"),
);
const mydbText = readIfExists(
  join(root, "src", "app", "work", "projects", "mydb.mdx"),
);

const contentSource = ts.createSourceFile(
  "content.tsx",
  contentText,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);
const homeObject = findConstObject(contentSource, "home");
const homeDescriptionText = getPropertyText(contentSource, homeObject, "description");
const homeSublineText = getPropertyText(contentSource, homeObject, "subline");
const normalizedHomeDescriptionText = homeDescriptionText.replace(/\s+/g, " ");
const normalizedHomeSublineText = homeSublineText.replace(/\s+/g, " ");

const aboutObject = findConstObject(contentSource, "about");
const workObject = getObjectProperty(aboutObject, "work");
const experienceObjects = getObjectArrayProperty(workObject, "experiences");
const tencentExperienceIndex = experienceObjects.findIndex((experience) =>
  /腾讯/.test(getPropertyText(contentSource, experience, "company")),
);
const tonghuashunExperienceIndex = experienceObjects.findIndex((experience) =>
  /同花顺/.test(getPropertyText(contentSource, experience, "company")),
);
const tencentExperience = experienceObjects[tencentExperienceIndex];
const tencentCompanyText = getPropertyText(contentSource, tencentExperience, "company");
const tencentRoleText = getPropertyText(contentSource, tencentExperience, "role");
const tencentTimeframeText = getPropertyText(contentSource, tencentExperience, "timeframe");
const tonghuashunExperience = experienceObjects[tonghuashunExperienceIndex];
const tonghuashunRoleText = getPropertyText(contentSource, tonghuashunExperience, "role");
const tonghuashunAchievementsText = getPropertyText(
  contentSource,
  tonghuashunExperience,
  "achievements",
).replace(/\s+/g, " ");

const technicalObject = getObjectProperty(aboutObject, "technical");
const skillCategoryObjects = getObjectArrayProperty(technicalObject, "skills");
const skillCategories = skillCategoryObjects.map((body) => ({
  title: getPropertyText(contentSource, body, "title"),
  body: body.getText(contentSource),
}));
const skillCategoryTitles = skillCategories.map(({ title }) => title);
const skillCategoryBodies = new Map(skillCategories.map(({ title, body }) => [title, body]));
const backendSkillsText = skillCategoryBodies.get("传统后端") ?? "";
const aiAgentSkillsText = skillCategoryBodies.get("AI Agent / AI 应用工程化") ?? "";
const normalizedBackendSkillsText = backendSkillsText.replace(/\s+/g, " ");
const normalizedAiAgentSkillsText = aiAgentSkillsText.replace(/\s+/g, " ");

const publicFacingFiles = [
  "src/resources/content.tsx",
  "src/components/Header.tsx",
  "src/components/ProjectCard.tsx",
  "src/app/about/page.tsx",
  "src/app/work/page.tsx",
  "src/app/work/[slug]/page.tsx",
  "src/utils/formatDate.ts",
  "src/app/work/projects/stockbuddy.mdx",
  "src/app/work/projects/gage.mdx",
  "src/app/work/projects/financial-memory.mdx",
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
  [
    "Tencent experience keeps company, department, role, and timeframe together",
    /腾讯/.test(tencentCompanyText) &&
      /FIT/.test(tencentCompanyText) &&
      /AI Native 工程师/.test(tencentRoleText) &&
      /2026\.06 - 至今/.test(tencentTimeframeText),
  ],
  [
    "home description presents Tencent as the current internship",
    /腾讯/.test(homeDescriptionText) && /(?:实习|AI Native)/.test(homeDescriptionText),
  ],
  [
    "home subline presents Tencent as the current internship",
    /腾讯/.test(homeSublineText) &&
      /(?:目前|当前|至今)/.test(homeSublineText) &&
      /(?:实习|AI Native)/.test(homeSublineText),
  ],
  [
    "home description covers backend and AI Agent positioning",
    ["Java", "Go", "后端系统", "AI Agent 工程化"].every((term) =>
      normalizedHomeDescriptionText.includes(term),
    ),
  ],
  [
    "home subline covers backend and AI Agent positioning",
    ["Java", "Go", "后端系统", "AI Agent 工程化"].every((term) =>
      normalizedHomeSublineText.includes(term),
    ),
  ],
  [
    "home does not present Tonghuashun as current",
    !/(?:目前|当前)[^，。；;]{0,20}同花顺|同花顺[^，。；;]{0,20}(?:目前|当前|至今)/.test(
      `${homeDescriptionText}\n${homeSublineText}`,
    ),
  ],
  [
    "Tencent experience appears before Tonghuashun",
    tencentExperienceIndex !== -1 &&
      tonghuashunExperienceIndex !== -1 &&
      tencentExperienceIndex < tonghuashunExperienceIndex,
  ],
  ["includes StockBuddy", /StockBuddy/.test(allText)],
  ["includes internship company", /浙江核新同花顺网络信息股份有限公司/.test(contentText)],
  ["includes NLP department", /NLP 部门/.test(allText)],
  ["includes Tonghuashun timeframe", /2026\.01 - 2026\.05/.test(contentText)],
  ["Tonghuashun role is Agent development", tonghuashunRoleText === "Agent 开发"],
  [
    "Tonghuashun evaluation summary matches the latest resume",
    [
      "ReAct",
      "Function Calling",
      "环境租约",
      "内置 Harness",
      "外部 Agent",
      "External Harness",
      "Harbor",
      "ForecastBench",
      "Tau2",
      "产物落盘与结果评估",
    ].every((term) => tonghuashunAchievementsText.includes(term)),
  ],
  [
    "Tonghuashun financial memory summary includes entity state",
    /金融助手长期记忆服务.*实体状态/.test(tonghuashunAchievementsText),
  ],

  ["uses correct email", /shanwenjie2333@163\.com/.test(allText)],
  ["uses correct phone", /15962018227/.test(allText)],
  ["public resume path exists", existsSync(join(root, "public", "resume", "shan-wenjie-resume.pdf"))],
  ["site links to resume PDF", /\/resume\/shan-wenjie-resume\.pdf/.test(srcText)],

  [
    "uses the exact evaluation engine name",
    /通用 AI 评测和计量引擎/.test(contentText) &&
      /title:\s*["']通用 AI 评测和计量引擎["']/.test(evaluationEngineText),
  ],
  ["includes financial memory service", /金融助手长期记忆服务/.test(allText)],
  ["includes Ksmart", /Ksmart/.test(allText)],
  ["includes MYDB", /MYDB/.test(allText)],
  ["does not include HiThinking CLI", !/HiThinking CLI|hithinking-cli/.test(allText)],

  ["evaluation engine includes ReAct", /ReAct/.test(evaluationEngineText)],
  ["evaluation engine includes Function Calling", /Function Calling/.test(evaluationEngineText)],
  ["evaluation engine includes environment leases", /环境租约/.test(evaluationEngineText)],
  [
    "evaluation engine includes built-in Harness and external Agent modes",
    /内置 Harness/.test(evaluationEngineText) && /外部 Agent/.test(evaluationEngineText),
  ],
  ["evaluation engine includes External Harness", /External Harness/.test(evaluationEngineText)],
  ["evaluation engine includes Harbor", /Harbor/.test(evaluationEngineText)],
  ["evaluation engine includes ForecastBench", /ForecastBench/.test(evaluationEngineText)],
  ["evaluation engine includes Tau2", /Tau2/.test(evaluationEngineText)],
  [
    "public content excludes unsupported evaluation terms",
    !/AgentRuntime|TrialManager|TerminalBench 2\.0|pass@k/.test(publicFacingText),
  ],

  ["StockBuddy includes Cron state machine", /Job\/Run 状态机/.test(stockbuddyText)],
  ["StockBuddy includes CAS Claim", /CAS Claim/.test(stockbuddyText)],
  ["StockBuddy includes OpenClaw Cron Provider", /OpenClaw Cron Provider/.test(stockbuddyText)],
  ["StockBuddy includes append-only checkpoints", /Append-only Checkpoint/.test(stockbuddyText)],
  [
    "StockBuddy includes multi-session WebSocket",
    /多 Session/.test(stockbuddyText) && /WebSocket/.test(stockbuddyText) && /Redis/.test(stockbuddyText),
  ],
  [
    "StockBuddy includes COS file space",
    /COS/.test(stockbuddyText) && /MySQL/.test(stockbuddyText) && /用户文件空间/.test(stockbuddyText),
  ],

  ["financial memory includes prepareTurn", /prepareTurn/.test(financialMemoryText)],
  ["financial memory includes commitTurn", /commitTurn/.test(financialMemoryText)],
  ["financial memory includes MemoryPack", /MemoryPack/.test(financialMemoryText)],
  ["financial memory includes SQLite sidecar", /SQLite sidecar/.test(financialMemoryText)],
  [
    "financial memory includes state and event semantics",
    /STATE 覆盖/.test(financialMemoryText) && /EVENT 追加/.test(financialMemoryText),
  ],
  [
    "financial memory includes governance controls",
    /用户隔离/.test(financialMemoryText)
      && /敏感拒写/.test(financialMemoryText)
      && /审计回放/.test(financialMemoryText)
      && /删除治理/.test(financialMemoryText),
  ],

  ["Ksmart includes Spring Security", /Spring Security/.test(ksmartText)],
  ["Ksmart includes JWT", /JWT/.test(ksmartText)],
  ["Ksmart includes RBAC", /RBAC/.test(ksmartText)],
  ["Ksmart includes Redis Bitmap", /Redis Bitmap/.test(ksmartText)],
  ["Ksmart includes SSE", /SSE/.test(ksmartText)],

  ["MYDB includes DataManager", /DataManager/.test(mydbText)],
  ["MYDB includes PageCache", /PageCache/.test(mydbText)],
  ["MYDB includes WAL", /WAL/.test(mydbText)],
  ["MYDB includes 120ms", /120ms/.test(mydbText)],
  ["MYDB includes 1ms", /1ms/.test(mydbText)],

  ["navigation and UI labels are Chinese", /label: "首页"/.test(allText) && /label: "关于"/.test(allText) && /label: "项目"/.test(allText)],
  ["about sections are Chinese", /title: "个人简介"/.test(allText) && /title: "实习经历"/.test(allText) && /title: "教育经历"/.test(allText) && /title: "技术能力"/.test(allText)],
  [
    "skills are strictly grouped into backend and AI Agent categories",
    JSON.stringify(skillCategoryTitles)
      === JSON.stringify(["传统后端", "AI Agent / AI 应用工程化"]),
  ],
  [
    "backend skills match the latest resume",
    ["Java", "Go", "Spring Boot", "gRPC", "GORM", "MySQL", "Redis", "Kafka", "Elasticsearch"]
      .every((skill) => backendSkillsText.includes(skill)),
  ],
  [
    "backend skills include data structures and algorithms",
    normalizedBackendSkillsText.includes("数据结构与算法"),
  ],
  [
    "backend skills include complete engineering fundamentals",
    [
      "接口设计",
      "任务调度",
      "工程化落地",
      "MVCC",
      "缓存设计",
      "消息异步解耦",
      "全文检索与召回",
    ].every((skill) => normalizedBackendSkillsText.includes(skill)),
  ],
  [
    "AI Agent skills match the latest resume",
    ["LangChain4j", "RAG", "Agent Loop", "Tool Calling", "MCP", "Cursor", "Claude Code", "OpenSpec"]
      .every((skill) => aiAgentSkillsText.includes(skill)),
  ],
  [
    "AI Agent skills include the complete engineering toolchain",
    [
      "沙箱执行",
      "MCP Server",
      "Agent Skills",
      "Vibe Coding",
      "SDD",
      "Harness Engineering",
    ].every((skill) => normalizedAiAgentSkillsText.includes(skill)),
  ],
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
    "has StockBuddy MDX page",
    existsSync(join(root, "src", "app", "work", "projects", "stockbuddy.mdx")),
  ],
  [
    "has Financial Memory MDX page",
    existsSync(join(root, "src", "app", "work", "projects", "financial-memory.mdx")),
  ],
  [
    "does not have HiThinking MDX page",
    !existsSync(join(root, "src", "app", "work", "projects", "hithinking-cli.mdx")),
  ],
  ["has Ksmart MDX page", existsSync(join(root, "src", "app", "work", "projects", "ksmart.mdx"))],
  ["has MYDB MDX page", existsSync(join(root, "src", "app", "work", "projects", "mydb.mdx"))],
  ["does not have PaiSmart MDX page", !existsSync(join(root, "src", "app", "work", "projects", "paismart.mdx"))],
  [
    "does not have HiThinking CLI cover",
    !existsSync(join(root, "public", "images", "projects", "hithinking-cli-cover.svg")),
  ],
  [
    "uses latest resume project order",
    /const projectOrder = \[\s*"stockbuddy",\s*"gage",\s*"financial-memory",\s*"ksmart",\s*"mydb"\s*\];/
      .test(projectsComponentText),
  ],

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
