# Portfolio Review Fixes Spec

日期：2026-05-06

## 1. 背景

当前个人网站已经从旧版暗色玻璃拟态改成浅色手绘专业风，并且通过了静态验收脚本：

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

脚本结果为全部 PASS，说明以下结构性要求已经满足：

- `#internship` 和 `#education` 已分离
- Chart.js、雷达图、百分比技能条已移除
- GitHub 占位链接已替换
- 外链具备 `rel="noopener noreferrer"`
- CSS 中已有 `prefers-reduced-motion`

但人工 review 和 Edge headless 截图发现仍有 3 个需要修复的问题：

1. 移动端首屏横向溢出，标题、导航、便签墙被裁切
2. `.reveal` 默认隐藏内容，页面可见性依赖 JS 成功执行
3. 缺少键盘焦点样式，Tab 导航不够清楚

本 spec 只覆盖这些 review 后的修复，不重新设计页面内容，不更换技术栈。

## 2. 修改目标

修复后页面应满足：

- 390px 移动端宽度下没有横向裁切
- 移动端 Hero 标题能自然换行，`单文杰` 不被裁掉
- 移动端便签墙全部在卡片内部可读，不横向溢出
- 移动端导航按钮可见，展开菜单不超出屏幕
- 即使 JS 未加载，页面主体内容仍然可见
- 键盘用户能清楚看到当前焦点
- 现有静态验收脚本继续全部通过

## 3. 非目标

本次不做：

- 不引入 React、Vite、Tailwind 或新的构建系统
- 不重写项目内容、经历文案或联系方式
- 不恢复项目弹窗
- 不新增复杂滚动视差或鼠标跟随特效
- 不用 `overflow-x: hidden` 作为唯一修复手段掩盖布局问题

`overflow-x: hidden` 可以作为最终防护，但必须先从标题、导航和便签宽度上解决真实溢出来源。

## 4. 需要修改的文件

### `style.css`

负责：

- 移动端标题换行和尺寸约束
- 移动端导航宽度和展开菜单定位
- 移动端便签墙布局重置
- reveal 渐进增强样式
- focus-visible 可访问性样式

### `main.js`

负责：

- reveal 动画只在 JS 成功初始化后启用
- 保持导航 toggle 和 active nav 逻辑
- 不新增与视觉装饰强绑定的复杂逻辑

### `scripts/verify-portfolio.mjs`

负责：

- 增加静态检查，防止后续再次丢失 focus-visible 和 reveal 渐进增强

## 5. 问题 1：移动端横向溢出

### 现象

在 390px 宽度截图中：

- 顶部导航右侧被裁切，移动端菜单按钮不可见或不完整
- Hero 标题 `你好，我是单文杰` 横向超出屏幕
- 便签卡片在移动端仍保留桌面旋转和宽度行为，导致右侧溢出

相关位置：

- `style.css` 中 `.site-nav`
- `style.css` 中 `.hero h1`
- `style.css` 中 `.sketch-name`
- `style.css` 中 `.sticky-note`
- `style.css` 中 `@media (max-width: 640px)`

### 设计要求

移动端布局必须从“桌面缩小”改成“移动端重排”：

- 标题拆成两行：第一行 `你好，我是`，第二行 `单文杰`
- `单文杰` 下划线保留，但宽度不能超出自身文字
- 便签从绝对定位手绘墙改成纵向便签列表
- 移动端便签不旋转，或旋转角度为 0
- nav 在 390px 下保持左右边距，菜单按钮必须可见
- nav 展开菜单宽度和 nav 本身一致

### CSS 修改规格

在移动端媒体查询内增加或调整：

```css
@media (max-width: 640px) {
  body {
    overflow-x: hidden;
  }

  .site-nav {
    width: calc(100% - 28px);
    max-width: calc(100% - 28px);
    margin: 12px auto 0;
    padding: 10px 12px;
    border-radius: 22px;
    box-shadow: 3px 3px 0 var(--line);
  }

  .nav-links {
    left: 0;
    right: 0;
    top: calc(100% + 8px);
    width: 100%;
  }

  .hero h1 {
    font-size: clamp(34px, 10vw, 42px);
    line-height: 1.08;
    max-width: 100%;
  }

  .sketch-name {
    display: block;
    width: fit-content;
    max-width: 100%;
    margin-top: 6px;
  }

  .hero-board {
    display: grid;
    gap: 12px;
    padding: 20px;
    min-height: auto;
    overflow: visible;
    box-shadow: 4px 4px 0 var(--line);
  }

  .profile-doodle {
    width: 96px;
    height: 96px;
  }

  .sticky-note {
    position: static;
    width: 100%;
    max-width: 100%;
    margin: 0;
    transform: none;
    animation: none;
  }

  .note-yellow,
  .note-blue,
  .note-pink,
  .note-mint {
    transform: none;
  }
}
```

### 验收标准

390px 宽度下：

- 不出现横向滚动条
- 顶部 nav 左右完整可见
- nav toggle 按钮完整可见
- `单文杰` 单独成行，不被裁切
- 所有便签都在 `hero-board` 内
- 便签文字不超出卡片

## 6. 问题 2：内容可见性依赖 JS

### 现象

当前 `.reveal` 默认：

```css
.reveal {
  opacity: 0;
  transform: translateY(18px);
}
```

这意味着如果 `main.js` 加载失败、执行异常或浏览器策略阻止脚本，页面主体会保持不可见。

### 设计要求

Reveal 动画必须改为渐进增强：

- 默认 HTML/CSS 状态下，内容全部可见
- 只有 JS 成功初始化后，才启用 reveal 初始隐藏态
- 如果浏览器不支持 IntersectionObserver，内容立即可见

### CSS 修改规格

将 reveal 样式改为：

```css
.reveal {
  opacity: 1;
  transform: none;
}

.reveal-ready .reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 520ms ease, transform 520ms ease;
}

.reveal-ready .reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

保留 reduced motion 降级：

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

### JS 修改规格

调整 `initReveal()`：

```javascript
function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;

  document.documentElement.classList.add("reveal-ready");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elements.forEach((element) => observer.observe(element));
}
```

### 验收标准

- 删除或临时禁用 `main.js` 后，页面正文仍可见
- 启用 `main.js` 后，滚动进入动画仍存在
- 不支持 IntersectionObserver 的环境中内容立即可见
- 静态验收脚本检查到 `reveal-ready`

## 7. 问题 3：键盘焦点样式缺失

### 现象

当前 hover 样式较完整，但没有显式 `:focus-visible` 样式。键盘用户使用 Tab 时，难以确认当前焦点。

相关元素：

- `.nav-brand`
- `.nav-links a`
- `.nav-toggle`
- `.button`
- `.contact-card`

### 设计要求

焦点样式应明显、统一，且符合手绘风：

- 使用蓝色或黄色粗描边
- 保留原有黑色描边和卡片阴影
- 不造成布局跳动
- 对导航链接、按钮、联系卡片都生效

### CSS 修改规格

增加：

```css
.nav-brand:focus-visible,
.nav-links a:focus-visible,
.nav-toggle:focus-visible,
.button:focus-visible,
.contact-card:focus-visible {
  outline: 3px solid var(--blue);
  outline-offset: 4px;
}

.nav-links a:focus-visible::after {
  transform: scaleX(1);
}
```

可选增强：

```css
.button:focus-visible,
.contact-card:focus-visible {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 var(--line);
}
```

### 验收标准

- 使用 Tab 能看到 nav brand 的焦点
- 使用 Tab 能看到每个导航链接的焦点
- 使用 Tab 能看到两个 Hero 按钮的焦点
- 使用 Tab 能看到联系卡片的焦点
- 焦点样式不导致文字位移或卡片抖动

## 8. 验收脚本增强

当前 `scripts/verify-portfolio.mjs` 已检查结构和基础安全，但还不能防止这次 review 发现的问题回归。

增加以下检查：

```javascript
["has focus-visible styles", /:focus-visible/.test(css)],
["uses reveal progressive enhancement", /reveal-ready/.test(css + js)],
["mobile resets sticky note transforms", /@media\s*\(max-width:\s*640px\)[\s\S]*\.sticky-note[\s\S]*transform:\s*none/.test(css)],
["mobile constrains sketch name", /@media\s*\(max-width:\s*640px\)[\s\S]*\.sketch-name[\s\S]*display:\s*block/.test(css)]
```

验收标准：

- 修复前至少部分新增检查失败
- 修复后全部检查通过

## 9. 视觉验收流程

### 静态检查

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

期望：

```text
All portfolio verification checks passed.
```

### 桌面截图

```powershell
& 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' `
  --headless `
  --disable-gpu `
  --hide-scrollbars `
  --user-data-dir='E:\Developing\portfolio\.tmp-edge-desktop' `
  --screenshot='E:\Developing\portfolio\review-desktop.png' `
  --window-size=1365,900 `
  'file:///E:/Developing/portfolio/index.html'
```

桌面期望：

- 首屏仍是浅色手绘专业风
- 左侧文案和右侧便签墙均完整显示
- 导航条完整显示
- Hero 文案没有被下划线遮挡

### 移动端截图

```powershell
& 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' `
  --headless `
  --disable-gpu `
  --hide-scrollbars `
  --user-data-dir='E:\Developing\portfolio\.tmp-edge-mobile' `
  --screenshot='E:\Developing\portfolio\review-mobile.png' `
  --window-size=390,844 `
  'file:///E:/Developing/portfolio/index.html'
```

移动端期望：

- nav 完整显示
- `单文杰` 完整显示
- 便签全部在屏幕内
- 页面没有横向裁切
- 首屏仍保留手绘风格，而不是退化成普通卡片列表

### 临时文件清理

截图检查后清理：

```powershell
$targets = @(
  'E:\Developing\portfolio\review-desktop.png',
  'E:\Developing\portfolio\review-mobile.png',
  'E:\Developing\portfolio\.tmp-edge-desktop',
  'E:\Developing\portfolio\.tmp-edge-mobile'
)

foreach ($t in $targets) {
  if (Test-Path -LiteralPath $t) {
    Remove-Item -LiteralPath $t -Recurse -Force
  }
}
```

## 10. 完成定义

本次修复只有同时满足以下条件才算完成：

- 静态验收脚本全部 PASS
- 桌面截图无明显视觉退化
- 390px 移动端截图无裁切
- JS 禁用时页面内容仍可见
- Tab 键导航有明显焦点
- 原有内容结构不回退，实习和教育仍分离
- 不新增框架或构建步骤

## 11. 建议实施顺序

1. 先增强 `scripts/verify-portfolio.mjs`
2. 修复 `style.css` 移动端 nav、标题、便签溢出
3. 修改 reveal CSS 为默认可见
4. 修改 `main.js`，只在初始化后添加 `reveal-ready`
5. 增加 `:focus-visible` 样式
6. 跑静态验收脚本
7. 生成桌面和移动端截图
8. 清理截图和 Edge 临时目录

## 12. 风险和取舍

- 移动端禁用便签旋转会减少一点手绘感，但能显著提高可读性
- `overflow-x: hidden` 只能作为兜底，不能替代真实布局修复
- reveal 渐进增强可能带来短暂内容闪现，但比 JS 失败导致整页不可见更可靠
- focus-visible 会让页面在键盘操作时出现明显描边，这是可访问性收益，不应为了视觉“干净”移除
