## ADDED Requirements

### Requirement: Portfolio content matches the updated resume

The portfolio SHALL reflect the updated resume at `C:\Users\admin\Desktop\单文杰 (1).pdf` as the source of truth for public positioning, skills, internship content, selected work, and resume download.

#### Scenario: Updated role and profile are visible

- **GIVEN** a visitor opens the portfolio Home or About page
- **WHEN** they read the profile content
- **THEN** the site communicates `JAVA 后端开发实习生 / AI Agent 开发` or equivalent `Java 后端 / AI Agent 工程化` positioning
- **AND** the site identifies 单文杰 as an 东南大学硕士 student and 浙江核新同花顺 AI Agent intern
- **AND** the site does not show stale template identities or `LuN3cy`

#### Scenario: Home hero is person-first

- **GIVEN** a visitor opens the Home page
- **WHEN** the first viewport renders
- **THEN** the hero prioritizes 单文杰's identity, role, direction, and navigation actions
- **AND** the hero does not show a single-project-specific featured badge
- **AND** any selected project promotion appears below the hero or on the Work page instead of dominating the first viewport

#### Scenario: Skills match resume categories

- **GIVEN** a visitor opens the About page
- **WHEN** they read the skills section
- **THEN** the site includes Java 后端, 中间件与存储, AI Agent 工程化, AI 应用开发, and 工程工具 categories
- **AND** the skills mention representative terms from the resume including JUC, JVM, InnoDB, MVCC, Tool Calling, ToolRouter, MCP, 长期记忆, trace 回放, Embedding, BM25, Rerank, Prompt, Spring AI, mem0, Docker, Git, Linux, Cursor, Claude Code, and Codex

### Requirement: Internship section includes both updated internship projects

The portfolio SHALL show both internship projects from the updated resume under the 同花顺/NLP department internship context.

#### Scenario: AI evaluation engine internship project is current

- **GIVEN** a visitor opens the About page or 通用AI评估和计量引擎 work page
- **WHEN** they read the 通用AI评估和计量引擎 content
- **THEN** the site describes 通用AI评估和计量引擎 as an AI Agent 执行、评估与计量 system for internal financial models, 问财类 AI 投资助手, and post-training data construction scenarios
- **AND** the site mentions Trace 采集, model inference, tool calls, sandbox execution, verification results, and failure attribution

#### Scenario: Financial memory internship project is present

- **GIVEN** a visitor opens the About page or Work page
- **WHEN** they read internship or selected work content
- **THEN** the site includes `金融助手长期记忆服务`
- **AND** the site describes it as a mem0 fork-based long-term memory service for investment-advisor AI Agents
- **AND** the site mentions user profile, interaction preference, financial entity state, historical investment events, memory write, recall, filter, audit, and replay

### Requirement: Work list uses resume-aligned selected projects

The Work page SHALL expose selected projects that match the updated resume naming and priority.

#### Scenario: Work page project set is correct

- **GIVEN** a visitor opens `/work`
- **WHEN** the work list renders
- **THEN** it includes 通用AI评估和计量引擎, Financial Memory Service or 金融助手长期记忆服务, Ksmart, and MYDB
- **AND** it does not publicly show `PaiSmart`
- **AND** 通用AI评估和计量引擎 and Financial Memory are identifiable as internship projects
- **AND** Ksmart and MYDB are identifiable as project experience or independent projects

#### Scenario: Ksmart replaces PaiSmart

- **GIVEN** the site source and public pages are built
- **WHEN** content is searched
- **THEN** public-facing source SHALL use `Ksmart`
- **AND** public-facing source SHALL NOT use `PaiSmart`
- **AND** the Ksmart page SHALL describe an enterprise RAG knowledge-base platform using Spring Boot 3.4, Spring AI, Elasticsearch 8, Kafka, Redis, and MinIO

### Requirement: Project detail pages include resume-specific technical depth

Each selected work detail page SHALL include concrete architecture, responsibility, and outcome details from the updated resume.

#### Scenario: AI evaluation engine detail includes runtime architecture

- **GIVEN** a visitor opens the 通用AI评估和计量引擎 work detail page
- **WHEN** they read the architecture and highlights
- **THEN** the page mentions AgentRuntime, TrialManager, BenchmarkKit, Verifier, ArtifactSink, framework_loop, delegated mode, Harbor BaseEnvironment/provider abstraction, exec/upload/download/read/write/describe protocol, ToolSchemaIR, ToolCallIR, ToolResultIR, SWE-bench Pro, TerminalBench 2.0, ForecastBench, resolve rate, pass@k, and Brier

#### Scenario: Financial memory detail includes memory architecture

- **GIVEN** a visitor opens the Financial Memory work detail page
- **WHEN** they read the architecture and highlights
- **THEN** the page mentions mem0, MIRIX, typed memory, UserCore, InteractionPreference, FinancialEntityFact, InvestmentEvent, prepareTurn, commitTurn, SessionState, MemoryPack, decisionToken, turnHash, SQLite sidecar, memory_record_index, state_index, audit_log, event_idempotency, STATE overwrite, EVENT append, soft delete, export, replay, consistency check, OpenSpec, TDD, and 120 passing tests

#### Scenario: Ksmart detail includes RAG and auth implementation

- **GIVEN** a visitor opens the Ksmart work detail page
- **WHEN** they read the architecture and highlights
- **THEN** the page mentions MinIO, Kafka, Tika, text splitting, Embedding, index writing, Redis Bitmap, BM25, vector retrieval, Rerank, Spring Security, JWT, RBAC, and SSE streaming answers

#### Scenario: MYDB detail includes database internals and performance result

- **GIVEN** a visitor opens the MYDB work detail page
- **WHEN** they read the architecture and highlights
- **THEN** the page mentions Java NIO FileChannel, ByteBuffer, DataManager, B+ tree clustered index, WAL, 2PL, MVCC, repeatable read, SQL parser, custom Socket protocol, CRUD, multi-client connections, 60k-record pressure test, full scan around 120ms, and indexed query around 1ms

### Requirement: Updated resume PDF is downloadable

The portfolio SHALL provide the optimized resume PDF as a static downloadable asset.

#### Scenario: Resume download exists

- **GIVEN** the site is built
- **WHEN** a visitor activates the resume link
- **THEN** the link points to `/resume/shan-wenjie-resume.pdf`
- **AND** the file exists under `public/resume/shan-wenjie-resume.pdf`
- **AND** the file content comes from `C:\Users\admin\Desktop\单文杰 (1).pdf`

### Requirement: Optional music is user controlled

The portfolio MAY provide background music as an optional enhancement, but it SHALL never autoplay or distract from resume content.

#### Scenario: Music is off by default

- **GIVEN** a visitor opens any portfolio page
- **WHEN** the page first loads
- **THEN** no audio plays automatically
- **AND** audio starts only after the visitor explicitly activates the music control

#### Scenario: Music control is accessible and reversible

- **GIVEN** a visitor sees the music control
- **WHEN** they activate it by mouse or keyboard
- **THEN** the site toggles between play and pause states
- **AND** the control exposes an accessible label that communicates the current action
- **AND** the visitor can pause the music without navigating away

#### Scenario: Missing audio asset does not create a broken control

- **GIVEN** no local file exists at `public/audio/focus-loop.mp3`
- **WHEN** the site renders
- **THEN** the music control is hidden
- **AND** no broken audio request is exposed to visitors

#### Scenario: Audio source is local and legal

- **GIVEN** the music control is visible
- **WHEN** the implementation references an audio file
- **THEN** it references `/audio/focus-loop.mp3`
- **AND** it does not fetch remote audio URLs, playlist embeds, or third-party music widgets

### Requirement: Verification prevents resume drift

The project SHALL include automated checks that detect stale portfolio content after the resume sync.

#### Scenario: Content verification checks resume terms

- **GIVEN** a developer runs `npm run verify:content`
- **WHEN** the command scans site source and public assets
- **THEN** it passes only if updated resume terms are present, including 通用AI评估和计量引擎, Ksmart, 金融助手长期记忆服务, mem0, AgentRuntime, BenchmarkKit, SWE-bench Pro, TerminalBench 2.0, ForecastBench, Spring Security, JWT, RBAC, SSE, 120ms, and 1ms
- **AND** it fails if public-facing content still includes `PaiSmart`
- **AND** it fails if `/resume/shan-wenjie-resume.pdf` is missing
- **AND** it fails if a visible music control references a missing local audio file
