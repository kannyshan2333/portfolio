import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "文杰",
  lastName: "单",
  name: "单文杰",
  role: "JAVA 后端开发实习生 / AI Agent 开发",
  avatar: "/images/avatar.jpg",
  email: "shanwenjie2333@163.com",
  location: "Asia/Shanghai",
  languages: ["中文", "English"],
};

const newsletter: Newsletter = {
  display: false,
  title: <></>,
  description: <></>,
};

const social: Social = [
  {
    name: "Email",
    icon: "email",
    link: "mailto:shanwenjie2333@163.com",
    essential: true,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:15962018227",
    essential: true,
  },
  {
    name: "Resume",
    icon: "document",
    link: "/resume/shan-wenjie-resume.pdf",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/avatar.jpg",
  label: "Home",
  title: "单文杰 | JAVA 后端 & AI Agent 开发",
  description:
    "东南大学硕士在读，同花顺 NLP 部门 AI Agent 开发实习生，专注 Java 后端、通用AI评估和计量引擎、RAG 应用和长期记忆服务。",
  headline: <>把 AI Agent 做成稳定、可评测、可维护的工程系统</>,
  featured: {
    display: false,
    title: <>Selected work</>,
    href: "/work",
  },
  subline: (
    <>
      我是单文杰，东南大学硕士在读，同花顺 NLP 部门 AI Agent 开发实习生。
      <br />
      专注 Java 后端、通用AI评估和计量引擎、RAG 应用和长期记忆服务，
      <br />
      习惯把复杂能力拆成可测试、可扩展、可维护的工程模块。
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: "About – 单文杰",
  description:
    "单文杰，东南大学电子信息硕士在读，同花顺 NLP 部门 JAVA 后端开发实习生 / AI Agent 开发",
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
    title: "Profile",
    description: (
      <>
        我是单文杰，东南大学电子信息硕士在读，目前在浙江核新同花顺网络信息股份有限公司
        NLP 部门担任 JAVA 后端开发实习生，参与通用AI评估和计量引擎和金融助手长期记忆服务的开发。
        我关注 Java 后端、AI Agent 评估计量、RAG 应用和长期记忆服务落地，
        偏好把复杂能力拆成清晰模块，并通过配置、日志、测试和评测保证系统可维护。
        当前求职方向是后端开发、Java 后端、AI 应用工程化和 AI Agent 工程化。
      </>
    ),
  },
  work: {
    display: true,
    title: "Internship",
    experiences: [
      {
        company: "浙江核新同花顺网络信息股份有限公司 · NLP 部门",
        timeframe: "2026.01 - 至今",
        role: "JAVA 后端开发实习生 / AI Agent 开发",
        achievements: [
          <>
            通用AI评估和计量引擎：设计 AgentRuntime 状态机与 TrialManager
            调度，实现 framework_loop/delegated 双模式执行；构建 BenchmarkKit 接入 SWE-bench Pro、TerminalBench
            2.0、ForecastBench，覆盖 Tool IR 路由、Docker 沙箱隔离和 Verifier 评分闭环。
          </>,
          <>
            金融助手长期记忆服务：基于 mem0 构建 typed memory 系统，实现
            UserCore、InteractionPreference、FinancialEntityFact、InvestmentEvent
            四类结构化记忆，通过 prepareTurn/commitTurn 管理会话状态，SQLite sidecar
            持久化，支持审计回放与一致性校验。
          </>,
        ],
        images: [],
      },
      {
        company: "Ksmart",
        timeframe: "独立项目",
        role: "企业级 RAG 智能知识库平台",
        achievements: [
          <>
            基于 Spring Boot 3.4、Spring AI 和 Elasticsearch 8 构建完整 RAG
            链路，覆盖 Tika 文档解析、Embedding 向量化、BM25 + 向量检索 + Rerank 混合检索。
          </>,
          <>
            Spring Security + JWT + RBAC 权限控制，SSE 流式问答输出。
          </>,
        ],
        images: [],
      },
      {
        company: "MYDB",
        timeframe: "独立项目",
        role: "从零实现的轻量级关系型数据库",
        achievements: [
          <>
            Java NIO FileChannel/ByteBuffer 页式存储，B+ 树聚簇索引，WAL 故障恢复，2PL +
            MVCC 可重复读事务隔离，自定义 SQL 解析器和 Socket 协议。
          </>,
          <>6 万条数据压测：全表扫描约 120ms，索引查询约 1ms。</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "东南大学",
        description: <>硕士 / 电子信息 / 985</>,
      },
      {
        name: "南京信息工程大学",
        description: <>本科 / 机器人工程 / 双一流</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Skills",
    skills: [
      {
        title: "Java 后端",
        description: (
          <>
            Java、JUC 并发、JVM 调优、Spring Boot 3.4、MySQL（InnoDB、MVCC）、Spring
            Security、JWT、RBAC。
          </>
        ),
        tags: [
          { name: "Java" },
          { name: "Spring Boot" },
          { name: "MySQL" },
        ],
        images: [],
      },
      {
        title: "中间件与存储",
        description: <>Redis、Kafka、Elasticsearch 8、MinIO 组合异步链路、缓存、检索和对象存储。</>,
        tags: [
          { name: "Redis" },
          { name: "Kafka" },
          { name: "Elasticsearch" },
        ],
        images: [],
      },
      {
        title: "AI Agent 工程化",
        description: (
          <>
            AgentRuntime、ToolRouter、MCP、Tool Calling、长期记忆、Trace
            采集、BenchmarkKit、Verifier，强调可配置、可观察和可复现。
          </>
        ),
        tags: [],
        images: [],
      },
      {
        title: "AI 应用开发",
        description: (
          <>
            RAG 全链路（Embedding、BM25、Rerank）、Spring AI、mem0、Prompt
            工程、向量化检索和知识库问答。
          </>
        ),
        tags: [],
        images: [],
      },
      {
        title: "工程工具",
        description: <>Docker、Git、Linux、Cursor、Claude Code、Codex。</>,
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Blog",
  description: "",
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: "Projects – 单文杰",
  description: "通用AI评估和计量引擎、金融助手长期记忆服务、Ksmart、MYDB 等项目详情",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Gallery",
  description: "",
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
