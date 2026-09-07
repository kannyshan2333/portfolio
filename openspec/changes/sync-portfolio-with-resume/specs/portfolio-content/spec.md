## ADDED Requirements

### Requirement: Portfolio identity and timeline match the latest resume

The portfolio SHALL use `C:\Users\admin\Desktop\单文杰_东南大学_后端开发_秋招简历 (1).pdf` as the public source of truth.

#### Scenario: Current profile is visible

- **GIVEN** a visitor opens Home or About
- **WHEN** profile content renders
- **THEN** the site presents 单文杰 as `后端开发`
- **AND** identifies Tencent FIT as the current internship
- **AND** identifies Tonghuashun NLP as a previous internship
- **AND** does not describe the resume or suggest interview talking points

#### Scenario: Internship order and dates are correct

- **GIVEN** the About internship section renders
- **WHEN** experiences are listed
- **THEN** `腾讯 · FIT 部门 · AI Native 工程师 · 2026.06 - 至今` appears first
- **AND** `同花顺 · NLP 部门 · Agent 开发 · 2026.01 - 2026.05` appears second

### Requirement: Skills use two resume-aligned groups

The skills section SHALL contain exactly `传统后端` and `AI Agent / AI 应用工程化`.

#### Scenario: Backend skills are complete

- **GIVEN** a visitor reads `传统后端`
- **THEN** the content includes Java, Go, Spring Boot, gRPC, GORM, MySQL, Redis, Kafka, Elasticsearch, data structures and algorithms, MVCC, caching, asynchronous messaging, full-text retrieval, interface design, task scheduling, and engineering delivery

#### Scenario: AI engineering skills are complete

- **GIVEN** a visitor reads `AI Agent / AI 应用工程化`
- **THEN** the content includes LangChain4j, RAG, Agent Loop, Tool Calling, sandbox execution, MCP, Cursor, Claude Code, MCP Server, Agent Skills, Vibe Coding, SDD, Harness Engineering, and OpenSpec

### Requirement: Work list matches selected resume projects

The Work page SHALL expose exactly the resume-selected projects in the approved priority order.

#### Scenario: Project set and order are correct

- **GIVEN** a visitor opens `/work`
- **WHEN** projects render
- **THEN** the order is StockBuddy, 通用 AI 评测和计量引擎, 金融助手长期记忆服务, KSmart, MYDB
- **AND** HiThinking CLI is absent from content, generated routes, and project assets

### Requirement: StockBuddy provides resume-backed engineering depth

The StockBuddy detail page SHALL explain only the architecture and responsibilities supported by the latest resume.

#### Scenario: StockBuddy detail renders

- **GIVEN** a visitor opens `/work/stockbuddy`
- **THEN** the page covers Job/Run state, CAS Claim, idempotency, OpenClaw Cron Provider, cron-bridge, append-only checkpoints, multi-Session WebSocket/Redis messaging, COS/MySQL user file space, and answer feedback
- **AND** it does not invent performance or business metrics

### Requirement: Tonghuashun projects use the latest resume facts

The evaluation and financial-memory project pages SHALL use the latest Tonghuashun internship facts and terminology.

#### Scenario: Evaluation engine detail renders

- **GIVEN** a visitor opens `/work/gage`
- **THEN** the title is `通用 AI 评测和计量引擎`
- **AND** the page covers ReAct, Function Calling, environment leases, built-in Harness/external Agent modes, External Harness, Harbor, ForecastBench, and Tau2
- **AND** public content does not present AgentRuntime, TrialManager, TerminalBench 2.0, or pass@k as current resume facts

#### Scenario: Financial memory detail renders

- **GIVEN** a visitor opens `/work/financial-memory`
- **THEN** the page covers user profile, interaction preference, entity state, investment event, prepareTurn, commitTurn, MemoryPack, SQLite sidecar, STATE overwrite, EVENT append, user isolation, state filtering, sensitive-write rejection, audit replay, and deletion governance
- **AND** it does not reuse HiThinking CLI concepts

### Requirement: Latest resume is downloadable

The portfolio SHALL publish the supplied autumn-recruitment resume as its downloadable resume asset.

#### Scenario: Resume PDF identity matches

- **GIVEN** a visitor activates the Chinese resume link
- **THEN** it points to `/resume/shan-wenjie-resume.pdf`
- **AND** the public file has the same SHA256 hash as `C:\Users\admin\Desktop\单文杰_东南大学_后端开发_秋招简历 (1).pdf`

### Requirement: Public experience remains Chinese and silent

The portfolio SHALL retain Chinese public controls and SHALL NOT include background audio behavior.

#### Scenario: Template labels and audio remain absent

- **GIVEN** any public page renders
- **THEN** navigation, actions, section headings, and project headings are Chinese
- **AND** no background audio, autoplay, remote music source, or third-party music widget is present

### Requirement: Automated verification prevents drift

The repository SHALL include executable checks that fail when public content diverges from these requirements.

#### Scenario: Content verification is green

- **GIVEN** a developer runs `npm run verify:content`
- **THEN** it passes only when the timeline, two skill groups, five-project order, project-specific facts, PDF path, Chinese UI, removed HiThinking files, and no-audio behavior match these requirements
