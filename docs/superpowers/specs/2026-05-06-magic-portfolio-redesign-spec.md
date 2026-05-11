# Magic Portfolio 风格个人网站开发 Spec

## 1. 背景与目标

当前个人网站已经具备基础内容，但视觉方向仍不够高级，信息呈现更像普通简历页，缺少成熟作品集模板的内容系统、页面节奏和专业质感。本次重构以 [once-ui-system/magic-portfolio](https://github.com/once-ui-system/magic-portfolio) 为参考模板，目标是做一个可以放进简历、GitHub Profile、实习申请和求职投递中的个人网站。

目标不是简单复制模板皮肤，而是使用 Magic Portfolio 的产品思路：

- 内容集中配置，减少硬编码。
- 首页强调个人定位和精选作品。
- About / CV 独立承载教育、实习和技能。
- Work 用项目详情页讲清楚项目价值。
- Blog 可暂时关闭，后续可用于技术文章。
- Gallery 可暂时关闭或改成项目截图/架构图展示。

最终网站必须体现“后端工程 + AI Agent 工程化”的专业感，而不是手绘、贴纸、教程站或营销落地页风格。

## 2. 参考模板结论

Magic Portfolio 的公开说明显示，它是基于 Next.js 和 Once UI 的个人作品集模板，支持 MDX 项目/博客内容、About / CV 页面、Gallery 页面、自动 SEO / Open Graph 信息，以及通过内容文件控制页面区块显示。官方 README 提到主要修改入口包括 `src/resources/once-ui.config.js` 和 `src/resources/content.js`，项目和博客内容通过 `src/app/work/projects` 与 `src/app/blog/posts` 下的 MDX 文件扩展。

许可证为 CC BY-NC 4.0：允许分享和改编，但要求署名，且不允许商业用途。个人简历展示通常可按非商业用途处理，但页面页脚或 About 页必须保留清晰 attribution。如果后续用于商业接单、公司业务、收费产品宣传，必须更换模板或购买/确认商业授权。

参考来源：

- Magic Portfolio GitHub: <https://github.com/once-ui-system/magic-portfolio>
- Magic Portfolio Demo: <https://demo.magic-portfolio.com>
- Once UI 产品页: <https://once-ui.com/products/magic-portfolio>
- License: <https://github.com/once-ui-system/magic-portfolio/blob/main/LICENSE>

## 3. 推荐开发路线

采用“模板二次开发”路线，而不是继续维护当前纯静态 `index.html + style.css + main.js`。

原因：

- Magic Portfolio 的高级感主要来自设计系统、排版、内容模型和页面组合，不只是几个 CSS 色值。
- 你现在的内容已经适合拆成 Home、About/CV、Work 三个核心页面。
- 后续添加项目详情、技术文章、简历 PDF、项目截图时，MDX 比单页 HTML 更可维护。
- Next.js + Once UI 能提供更完整的 SEO、响应式和动效基础。

非推荐路线：

- 不建议继续在当前静态页面上硬仿 Magic Portfolio。这样短期能像一点，但后续内容越多越难维护。
- 不建议直接复制模板默认文案、默认项目或默认视觉资产。所有内容必须换成你的真实经历。

## 4. 技术栈

### 必选

- Next.js：沿用 Magic Portfolio 模板。
- TypeScript：沿用模板结构，减少隐式类型错误。
- Once UI：作为主设计系统，不另引入 shadcn/ui、Bootstrap 或其他 UI 框架。
- MDX：用于项目详情页，后续可用于博客。
- GitHub：代码托管。

### 可选

- Vercel：首选部署方式，最贴合 Next.js 模板。
- GitHub Pages：仅作为备选。如果坚持 GitHub Pages，需要先验证模板是否支持纯静态导出，并处理 Next.js image、OG routes、basePath、assetPrefix 等问题。

### 禁止

- 不引入 Chart.js、ECharts 或雷达图。
- 不使用百分比技能条。
- 不使用大面积糖果色、贴纸、粗描边、卡通图标。
- 不把整个网站做成单屏炫技动画，内容可读性优先。

## 5. 信息架构

### 页面结构

网站采用 4 个核心页面，2 个预留页面：

1. Home
   - 个人定位。
   - 精选能力。
   - 精选项目入口。
   - 最近经历摘要。
   - 联系入口。

2. About / CV
   - 个人简介。
   - 实习经历。
   - 学校经历。
   - 技能栈。
   - 简历下载入口。

3. Work
   - 项目列表。
   - 每个项目跳转独立 MDX 详情页。
   - 项目按照“实习项目 / 独立项目 / 学习型系统项目”分组或打标签。

4. Contact
   - Email。
   - Phone。
   - GitHub。
   - 可选：LinkedIn / Bilibili / 掘金，当前没有真实主页则不展示。

5. Blog
   - 第一版关闭。
   - 后续有 2 篇以上高质量技术文章再开启。

6. Gallery
   - 第一版关闭或改成“Project Visuals”。
   - 可放项目架构图、RAG 检索流程图、AgentLoop 流程图。

### 导航

桌面端导航：

- Home
- About
- Work
- Contact

移动端导航：

- 使用模板默认移动导航。
- 不超过 4 个主导航项。

## 6. 内容映射

### 个人身份

姓名：单文杰  
英文/简称：Shan Wenjie / SWJ  
定位：Java 后端开发 / AI Agent 工程化  
一句话主张：

> 把 AI Agent 做成稳定、可评测、可维护的工程系统。

备选英文 tagline：

> Backend engineer focused on reliable AI Agent systems.

### Home 页面内容

首屏必须包含：

- 姓名：单文杰。
- 当前身份：东南大学硕士在读 / 同花顺后端与 AI Agent 开发实习生。
- 方向：Java 后端、RAG、AI Agent、评测系统、工程化落地。
- 主按钮：View Work。
- 次按钮：Contact / Download CV。

首屏不展示：

- 长段履历。
- 详细项目 bullet。
- 电话号码。
- 技能百分比。

### About / CV 页面内容

分区：

1. Profile
   - 2 到 3 句话，说明你做什么、擅长什么、正在找什么方向。

2. Internship
   - 浙江核新同花顺。
   - 时间：2026.01 - 至今。
   - 岗位：后端开发 / AI Agent 开发实习生。
   - 保留 4 条高含金量 bullet：
     - AgentLoop 多轮执行状态机。
     - ToolRouter 工具路由层。
     - SWE-bench 等评测链路。
     - YAML 配置驱动评测流水线。

3. Education
   - 东南大学，硕士，电子信息，2024.09 - 2027.06。
   - 南京信息工程大学，本科，机器人工程，2020.09 - 2024.06。

4. Skills
   - Backend：Java、Spring Boot、MySQL、Redis、Kafka。
   - AI Engineering：RAG、Agent Loop、MCP、Evaluation、Spring AI。
   - Infra：Docker、Elasticsearch、MinIO、Linux、Git。

### Work 页面内容

第一版必须有 3 个项目：

1. GAGE
   - 类型：实习项目。
   - 核心价值：配置驱动的 AI Agent Benchmark 评测平台。
   - 技术关键词：AgentLoop、ToolRouter、MCP、Docker、YAML、SWE-bench。

2. PaiSmart
   - 类型：独立项目。
   - 核心价值：企业级 RAG 智能知识库平台。
   - 技术关键词：Spring Boot 3.4、Spring AI、Elasticsearch 8、Kafka、MinIO、Redis Bitmap。

3. MYDB
   - 类型：独立项目。
   - 核心价值：轻量级关系型数据库实现。
   - 技术关键词：Java、FileChannel、ByteBuffer、B+ Tree、WAL、2PL、MVCC、NIO。

每个项目详情页必须包含：

- Overview：项目解决什么问题。
- My Role：你负责什么。
- Architecture：核心模块和数据流。
- Highlights：3 到 5 个技术亮点。
- Tech Stack：技术栈。
- Outcome：结果或收获。

如果没有线上 demo，不要放假链接。可以放 GitHub 仓库链接；没有仓库则隐藏按钮。

## 7. 视觉规范

整体关键词：

- 高级。
- 极简。
- 黑白灰为主。
- 低饱和点缀色。
- 大留白。
- 强排版。
- 克制动效。

### 色彩

优先沿用 Magic Portfolio / Once UI 的 token 系统。第一版建议：

- 主背景：白 / 近白。
- 主文字：黑 / 深灰。
- 次文字：中灰。
- 边线：低透明度灰。
- 点缀色：只选一个冷色或荧光绿，不做多色糖果盘。

### 字体

- 英文/数字：Inter 或模板默认字体。
- 中文：系统无衬线字体栈，不额外加载过多中文字体。
- Hero 标题要大，但不挤压移动端。
- 正文行高必须适合中文阅读。

### 组件风格

- 卡片使用细边线、轻阴影或无阴影。
- 圆角保持克制，不使用大圆角胶囊堆满页面。
- 项目卡片重点展示标题、类别、摘要、技术标签，不堆长列表。
- 不使用手绘线条、便利贴、贴纸、夸张旋转。

### 动效

保留：

- 页面进入渐入。
- 卡片 hover 轻微位移。
- 导航 active 状态。
- 可选：模板自带轻量过渡。

禁止：

- 大量滚动视差。
- 粒子背景。
- 3D 炫技但无内容价值的组件。
- 影响阅读的连续动效。

## 8. 内容文件设计

如果采用 Magic Portfolio 原结构，开发时以模板实际文件为准。内容层建议组织如下：

```text
src/resources/
  once-ui.config.ts      # 主题、路由开关、效果、布局配置
  content.tsx            # 个人信息、首页、about、social、work 配置

src/app/work/projects/
  gage.mdx
  paismart.mdx
  mydb.mdx

public/
  images/
    projects/
      gage-cover.png
      paismart-cover.png
      mydb-cover.png
  resume/
    shan-wenjie-resume.pdf
```

第一版可以没有真实项目截图，但必须使用高质量替代图：

- 项目架构图。
- 流程图。
- 代码/终端截图。
- 抽象封面图。

禁止使用廉价 stock 图或与项目无关的装饰图。

## 9. SEO 与简历投递要求

### Metadata

必须设置：

- Title：单文杰 | Java 后端 & AI Agent 工程化
- Description：东南大学硕士在读，同花顺后端与 AI Agent 开发实习生，关注 Java 后端、RAG、AI Agent 执行框架与评测系统。
- Open Graph image：使用定制封面，不使用模板默认图。

### 结构化内容

需要让招聘方 15 秒内看到：

- 你是谁。
- 你投什么方向。
- 你最近在哪里实习。
- 你做过哪 3 个项目。
- 怎么联系你。

### 链接

必须有：

- Email：`shanwenjie2333@163.com`
- Phone：`15962018227`
- GitHub：`https://github.com/shanwenjie2333`

本 spec 默认 `shanwenjie2333` 是你的个人 GitHub。`LuN3cy` 只作为此前参考站点的作者/示例身份，不进入你的网站展示内容。

## 10. 响应式要求

桌面端：

- 首屏不超过两栏。
- Hero 文案和精选内容之间保持足够留白。
- Work 卡片最多三列。

平板端：

- 两栏降为一栏或两列卡片。
- 导航保持可点击区域充足。

移动端：

- Hero 标题不能横向溢出。
- 所有项目卡片单列展示。
- 技术标签可换行，但不能撑破容器。
- Contact 链接允许自动换行。
- 不出现横向滚动。

## 11. 可访问性要求

- 所有交互元素必须有清晰 focus-visible 样式。
- 导航、按钮、外链具备可理解的 accessible name。
- 外链使用 `target="_blank"` 时必须带 `rel="noopener noreferrer"`。
- 颜色对比度满足普通正文可读性。
- 开启动效时仍需支持 `prefers-reduced-motion: reduce`。

## 12. 部署要求

### 推荐：Vercel

适合作为第一版部署目标：

- 对 Next.js 支持最好。
- 自动构建和预览方便。
- Magic Portfolio 官方也提供 Vercel 部署入口。

### 备选：GitHub Pages

只有在你明确要求“必须 GitHub Pages”时采用。开发前必须先做 spike：

1. 检查模板是否能静态导出。
2. 检查图片优化、OG image、动态 route 是否影响导出。
3. 配置 `basePath` 和 `assetPrefix`。
4. 用 GitHub Actions 构建并部署到 Pages。

如果 spike 不通过，回到 Vercel 部署。

## 13. 迁移步骤

1. 新建或克隆 Magic Portfolio 工程。
2. 安装依赖并跑通本地开发服务。
3. 清理模板默认内容和示例项目。
4. 配置主题、导航、页面开关和基础 metadata。
5. 写入个人信息、社交链接和首页文案。
6. 写入 About / CV 内容，明确拆分实习经历和学校经历。
7. 创建 GAGE、PaiSmart、MYDB 三个项目 MDX 详情页。
8. 增加或替换项目封面图。
9. 配置简历 PDF 下载入口。
10. 运行格式化、lint、build。
11. 做桌面端和移动端视觉 review。
12. 部署预览链接。
13. 做 3 轮 review：
    - Review 1：信息准确性和履历表达。
    - Review 2：视觉高级感和模板默认痕迹。
    - Review 3：移动端、SEO、可访问性和部署稳定性。

## 14. 验收标准

### 内容验收

- Home 清楚表达“Java 后端 / AI Agent 工程化”定位。
- Internship 和 Education 明确分开。
- GAGE、PaiSmart、MYDB 都有独立项目详情页。
- 没有模板作者的默认项目、默认姓名、默认社交链接。
- 没有虚假链接或占位符。

### 视觉验收

- 页面整体接近 Magic Portfolio 的高级极简风，而不是当前手绘/贴纸风。
- 色彩克制，主体为黑白灰，最多一个强调色。
- 卡片、按钮、导航不显廉价。
- Hero 首屏有强识别度，但不拥挤。

### 技术验收

- `npm run build` 成功。
- `npm run biome-write` 或模板内等价的格式化命令成功。
- 桌面端 1440px 无明显布局错位。
- 移动端 390px 无横向滚动。
- 外链安全属性正确。
- `prefers-reduced-motion` 生效。

### 部署验收

- 预览链接可公开访问。
- 刷新任意详情页不 404。
- Open Graph 标题、描述和图片正确。
- 简历下载链接可用。

## 15. 非目标

第一版不做：

- 多语言。
- 暗黑/亮色主题切换的深度定制。
- 博客内容生产。
- 复杂后台 CMS。
- 粒子、3D、Canvas 特效。
- 在线留言表单。
- 项目真实后端服务接入。

## 16. 风险与处理

### 许可证风险

Magic Portfolio 是 CC BY-NC 4.0，不是 MIT。处理方式：

- 第一版作为个人求职展示使用。
- 页脚或 About 页面保留 attribution。
- 如未来商业使用，重新评估授权。

### 模板默认感过重

处理方式：

- 删除默认图片和示例项目。
- 改写所有文案。
- 使用你的项目架构图和真实技术内容。
- 不照搬 demo 的页面顺序和标题。

### GitHub Pages 部署复杂

处理方式：

- 默认使用 Vercel。
- GitHub Pages 只在 spike 验证通过后做。

### 内容不够“高级”

处理方式：

- 项目详情页少写“我用了什么技术”，多写“解决了什么问题、为什么这样设计、结果是什么”。
- Bullet 保持短、硬、具体。
- 避免“熟悉、了解、掌握”堆词。

## 17. 开发完成后的 Review 清单

### Review 1：内容

- 是否能 15 秒看懂个人定位。
- 实习经历是否比学校经历更靠前。
- 项目亮点是否具体。
- 是否有错别字、乱码、时间错误。

### Review 2：视觉

- 是否还像模板默认站。
- 是否有廉价装饰。
- 移动端标题是否溢出。
- 卡片密度是否过高。

### Review 3：工程

- build 是否通过。
- 外链和简历下载是否可用。
- OG metadata 是否正确。
- 部署平台刷新详情页是否正常。

## 18. 实施边界

本 spec 只定义基于 Magic Portfolio 的个人网站重构需求。下一步应基于本 spec 输出 implementation plan，再开始代码迁移。实施前需要确认：

- 第一版部署使用 Vercel 还是 GitHub Pages。
- 是否有现成简历 PDF 和项目截图/架构图。
