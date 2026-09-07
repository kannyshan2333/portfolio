# 腾讯实习与秋招简历网站同步设计

## 目标

以 `C:\Users\admin\Desktop\单文杰_东南大学_后端开发_秋招简历 (1).pdf` 为公开经历的事实来源，把腾讯 FIT 部门实习同步到个人网站，同时清理已经不再使用的 HiThinking CLI 项目。网站继续作为简历的内容延伸，但公开文字直接描述经历和工程成果，不出现“简历里”“面试可聊”等解释性措辞。

## 页面结构

### 首页

- 身份定位保持为“后端开发”。
- 当前经历更新为腾讯 FIT 部门 AI Native 工程师，时间为 `2026.06 - 至今`。
- 简介覆盖 Java、Go、AI Agent 工程化与金融助手平台建设，不把单一项目名称做成首屏徽标。
- 首页项目顺序与项目页一致，首个项目为 StockBuddy。

### 关于页

实习经历按倒序展示：

1. 腾讯｜FIT 部门｜AI Native 工程师｜2026.06 - 至今
2. 同花顺｜NLP 部门｜Agent 开发｜2026.01 - 2026.05

腾讯经历展示 StockBuddy 的六项职责：中心化 Cron 服务、OpenClaw Cron Provider、Append-only Checkpoint、多 Session 对话、用户文件空间、回答反馈。

同花顺经历保留两个项目：

- 通用 AI 评测和计量引擎
- 金融助手长期记忆服务

教育经历按最新简历保持不变。

### 技术能力

继续保持两类结构，避免拆成过多零散卡片：

- **传统后端**：Java、Go、Spring Boot、gRPC、GORM、MySQL、Redis、Kafka、Elasticsearch，以及接口设计、任务调度、缓存、消息异步解耦和全文检索。
- **AI Agent / AI 应用工程化**：LangChain4j、RAG、Agent Loop、Tool Calling、沙箱执行、MCP、Cursor、Claude Code、MCP Server、Agent Skills、Vibe Coding、SDD、Harness Engineering、OpenSpec。

## 项目集合与顺序

项目页固定按以下顺序展示：

1. StockBuddy
2. 通用 AI 评测和计量引擎
3. 金融助手长期记忆服务
4. KSmart
5. MYDB

删除 HiThinking CLI 的 MDX 页面、封面资源、项目排序和所有公开引用。`/work/hithinking-cli` 构建后应返回 404。

恢复 `/work/financial-memory`，内容以新简历为准，不使用 HiThinking CLI 的记忆实现描述。

## StockBuddy 项目页

新增 `/work/stockbuddy`，使用现有 MDX 项目详情结构，章节保持中文：项目背景、我的职责、系统拆解、关键实现、技术栈。

内容重点：

- 中心化 Cron：Job/Run 状态机、事务、CAS Claim、多层幂等、重试、取消、超时和结果投递。
- Sandbox Cron 接入：OpenClaw Cron Provider、cron-bridge、关闭本地调度、稳定 ID、失败关闭。
- 可观测性：Agent 生命周期埋点、Append-only Checkpoint、执行轨迹上报、业务状态机解耦。
- 多 Session：WebSocket、Redis、同会话串行、跨会话并行、消息路由和多端同步。
- 文件空间：COS、MySQL、Session 与 Agent 产物关联、幂等去重、鉴权、收藏和软删除。
- 反馈闭环：点赞、点踩和反馈信息沉淀。

项目页只陈述已经在简历中出现的事实，不补造吞吐量、用户量、延迟、成功率或业务收益数字。

## 静态资源与简历

- 将最新 PDF 覆盖到 `public/resume/shan-wenjie-resume.pdf`。
- 为 StockBuddy 新增与现有项目封面一致的静态封面。
- 删除 `public/images/projects/hithinking-cli-cover.svg`。
- 金融助手长期记忆服务继续使用独立封面；如果旧封面已删除，则按现有项目视觉风格恢复。

## 校验与发布

内容校验必须确认：

- 腾讯、FIT、AI Native 工程师、StockBuddy、Cron、CAS Claim、WebSocket、Redis、COS 存在。
- 同花顺时间更新为 `2026.01 - 2026.05`。
- 金融助手长期记忆服务及其详情页存在。
- HiThinking CLI 及 `/work/hithinking-cli` 源文件不存在。
- 项目顺序正确，公开文案保持中文，音乐功能仍不存在。

执行 `npm run verify:content` 和 `npm run build`。本地构建应生成五个项目详情路由。部署到 Vercel 后验证首页、关于页、项目列表、五个详情页和新版简历 PDF；同时确认 `/work/hithinking-cli` 返回 404。

## 非目标

- 不调整 Once UI 视觉系统、导航结构或域名。
- 不新增虚构数据、仓库地址或产品演示链接。
- 不恢复背景音乐。
- 不修改腾讯或同花顺经历中未经简历确认的岗位、时间和成果。
