import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "文杰",
  lastName: "单",
  name: "单文杰",
  role: "后端开发",
  avatar: "/images/avatar.jpg",
  email: "shanwenjie2333@163.com",
  location: "Asia/Shanghai",
  languages: ["中文", "英语"],
};

const newsletter: Newsletter = {
  display: false,
  title: <></>,
  description: <></>,
};

const social: Social = [
  {
    name: "邮箱",
    icon: "email",
    link: "mailto:shanwenjie2333@163.com",
    essential: true,
  },
  {
    name: "电话",
    icon: "phone",
    link: "tel:15962018227",
    essential: true,
  },
  {
    name: "简历",
    icon: "document",
    link: "/resume/shan-wenjie-resume.pdf",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/avatar.jpg",
  label: "首页",
  title: "单文杰 | 后端开发",
  description:
    "东南大学硕士在读，同花顺 NLP 部门后端开发实习生，专注 Java 后端、AI Agent 工程化、RAG 应用和数据库系统。",
  headline: <>把 AI Agent 做成稳定、可评测、可维护的工程系统</>,
  featured: {
    display: false,
    title: <>精选项目</>,
    href: "/work",
  },
  subline: (
    <>
      我是单文杰，东南大学电子信息硕士在读，目前在同花顺 NLP 部门参与 AI Agent 工程化项目。
      <br />
      这里记录我在评测平台、Agent CLI 记忆系统、RAG 和数据库内核项目里的设计细节。
      <br />
      我更关注系统能不能被复现、被测试、被追踪，也能不能在复杂业务里长期维护。
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "关于",
  title: "关于单文杰",
  description:
    "单文杰，东南大学电子信息硕士在读，同花顺 NLP 部门后端开发。",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "个人简介",
    description: (
      <>
        我是单文杰，东南大学电子信息硕士在读，本科毕业于南京信息工程大学机器人工程专业。
        当前在浙江核新同花顺网络信息股份有限公司 NLP 部门担任 Java 后端开发实习生，
        主要参与通用AI评估和计量引擎相关 AI 工程化项目。
        <br />
        <br />
        我会在项目页里补充更多上下文：为什么要这样设计、
        我负责了哪段链路、系统如何保证稳定性和可回放性，以及项目里可以继续追问的技术点。
        我的求职方向是 Java 后端、AI 应用工程化和 AI Agent 工程化。
      </>
    ),
  },
  work: {
    display: true,
    title: "实习经历",
    experiences: [
      {
        company: "浙江核新同花顺网络信息股份有限公司 · NLP 部门",
        timeframe: "2026.01 - 至今",
        role: "后端开发",
        achievements: [
          <>
            通用AI评估和计量引擎：落地 Agent 评测主链路，覆盖多轮推理、工具调用、环境租约、
            验证执行和产物复盘。围绕 AgentRuntime 状态机和 TrialManager 调度，把一次评测拆成可观察、
            可重试、可归因的任务生命周期。
          </>,
          <>
            外部评测框架接入：设计内置 Agent 与外部 Agent 双模式调度，并通过 External Harness
            将 Harbor 等官方评测框架接入平台，统一配置翻译、Job 启动、进度观测和结果归一化。
            已接入 Tau2、TerminalBench 2.0 等任务，并支持 pass@k 等指标统计。
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "教育经历",
    institutions: [
      {
        name: "东南大学",
        description: <>硕士 / 电子信息 / 985 / 2024.09 - 2027.06</>,
      },
      {
        name: "南京信息工程大学",
        description: <>本科 / 机器人工程 / 双一流 / 2020.09 - 2024.06</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "技术能力",
    skills: [
      {
        title: "传统后端",
        description: (
          <>
            熟悉 Java 基础、JUC 并发、JVM 内存模型、常用数据结构与算法；熟悉 Spring Boot
            后端服务开发，具备接口设计、分层架构、异常处理、权限控制与工程化落地经验。熟悉
            MySQL、Redis、Kafka、Elasticsearch 等常用中间件，理解 MVCC、缓存设计、消息异步解耦、
            全文检索与召回等机制。
          </>
        ),
        tags: [
          { name: "Java" },
          { name: "JUC" },
          { name: "JVM" },
          { name: "Spring Boot" },
          { name: "MySQL" },
          { name: "Redis" },
          { name: "Kafka" },
          { name: "Elasticsearch" },
          { name: "MVCC" },
          { name: "RBAC" },
        ],
        images: [],
      },
      {
        title: "AI Agent / AI 应用工程化",
        description: (
          <>
            熟悉 LangChain4j、Spring AI 等 AI 应用开发框架，独立开发过涉及 RAG、Agent Loop、
            Tool Calling、沙箱执行、MCP 的智能体应用。能利用 Cursor、Claude Code、Codex
            等 AI 编程工具开发全栈项目，掌握 MCP Server 和 Agent Skills 的开发与发布；熟悉
            Vibe Coding、SDD、Harness Engineering 和 OpenSpec 等 AI 编程模式。
          </>
        ),
        tags: [
          { name: "RAG" },
          { name: "Agent Loop" },
          { name: "Tool Calling" },
          { name: "MCP" },
          { name: "LangChain4j" },
          { name: "Spring AI" },
          { name: "Cursor" },
          { name: "Claude Code" },
          { name: "Codex" },
          { name: "OpenSpec" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "文章",
  title: "文章",
  description: "",
};

const work: Work = {
  path: "/work",
  label: "项目",
  title: "项目经历",
  description:
    "补充展示通用AI评估和计量引擎、HiThinking CLI、Ksmart 企业级 RAG 知识库平台、MYDB 手写数据库等项目细节。",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "相册",
  title: "相册",
  description: "",
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
