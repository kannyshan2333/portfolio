# Portfolio Review Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the reviewed portfolio implementation so mobile layout, reveal behavior, and keyboard focus meet the review-fixes spec.

**Architecture:** Keep the site as a three-file static page plus the existing Node verification script. Use static checks first to catch regressions, then repair CSS and JS behavior without changing content structure or introducing a build step.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-in modules, Microsoft Edge headless screenshots.

---

## File Structure

- Modify: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`
  - Adds regression checks for `:focus-visible`, `reveal-ready`, mobile `.sketch-name`, and mobile `.sticky-note` reset.
- Modify: `E:\Developing\portfolio\style.css`
  - Fixes mobile overflow, progressive reveal CSS, and keyboard focus styles.
- Modify: `E:\Developing\portfolio\main.js`
  - Enables reveal animation only after JS initialization by adding `reveal-ready` to `<html>`.
- Inspect only: `E:\Developing\portfolio\index.html`
  - Content structure should remain unchanged unless a visual verification shows a semantic issue.

This directory is not a Git repository. Do not run commit commands unless the user initializes Git later.

## Task 1: Add Regression Checks to Verification Script

**Files:**
- Modify: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Insert the new static checks**

In `E:\Developing\portfolio\scripts\verify-portfolio.mjs`, add these checks before the closing `]` of the `checks` array:

```javascript
  ["has focus-visible styles", /:focus-visible/.test(css)],
  ["uses reveal progressive enhancement", /reveal-ready/.test(css + js)],
  ["mobile resets sticky note transforms", /@media\s*\(max-width:\s*640px\)[\s\S]*\.sticky-note[\s\S]*transform:\s*none/.test(css)],
  ["mobile constrains sketch name", /@media\s*\(max-width:\s*640px\)[\s\S]*\.sketch-name[\s\S]*display:\s*block/.test(css)]
```

The final section of the array should look like this:

```javascript
  ["supports reduced motion", /prefers-reduced-motion:\s*reduce/.test(css)],
  ["uses warm white theme variable", /--(?:color-)?bg:\s*#FFFDF7/i.test(css)],
  ["main js does not initialize radar", !/initRadar|animateSkillBars/.test(js)],
  ["has focus-visible styles", /:focus-visible/.test(css)],
  ["uses reveal progressive enhancement", /reveal-ready/.test(css + js)],
  ["mobile resets sticky note transforms", /@media\s*\(max-width:\s*640px\)[\s\S]*\.sticky-note[\s\S]*transform:\s*none/.test(css)],
  ["mobile constrains sketch name", /@media\s*\(max-width:\s*640px\)[\s\S]*\.sketch-name[\s\S]*display:\s*block/.test(css)]
];
```

- [ ] **Step 2: Run the script and confirm it catches the current issues**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected now:

```text
FAIL has focus-visible styles
FAIL uses reveal progressive enhancement
...
verification check(s) failed.
```

The exact failure count can vary if some CSS has already been edited, but at least one of the new checks must fail before implementation proceeds.

## Task 2: Fix Mobile Overflow in `style.css`

**Files:**
- Modify: `E:\Developing\portfolio\style.css`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Replace the mobile media block**

In `E:\Developing\portfolio\style.css`, replace the existing `@media (max-width: 640px)` block with this block:

```css
@media (max-width: 640px) {
  body {
    overflow-x: hidden;
  }

  .section-shell {
    width: min(100% - 28px, 1120px);
    padding: 56px 0;
  }

  .site-nav {
    width: calc(100% - 28px);
    max-width: calc(100% - 28px);
    margin: 12px auto 0;
    padding: 10px 12px;
    align-items: flex-start;
    border-radius: 22px;
    box-shadow: 3px 3px 0 var(--line);
  }

  .nav-toggle {
    display: inline-grid;
    flex: 0 0 auto;
    gap: 4px;
    width: 40px;
    height: 40px;
    place-content: center;
    border: 2px solid var(--line);
    border-radius: 12px;
    background: var(--white);
  }

  .nav-toggle span:not(.sr-only) {
    width: 18px;
    height: 2px;
    background: var(--line);
  }

  .nav-links {
    display: none;
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% + 8px);
    width: 100%;
    padding: 14px;
    background: var(--white);
    border: 2px solid var(--line);
    border-radius: 16px;
    box-shadow: 4px 4px 0 var(--line);
  }

  .site-nav.nav-open .nav-links {
    display: grid;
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
    min-height: auto;
    padding: 20px;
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

  .board-caption {
    position: static;
    margin-top: 4px;
  }
}
```

- [ ] **Step 2: Run the static check**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected after Task 2:

```text
PASS mobile resets sticky note transforms
PASS mobile constrains sketch name
```

Other checks related to `reveal-ready` and `:focus-visible` may still fail until later tasks.

## Task 3: Make Reveal Animation Progressive

**Files:**
- Modify: `E:\Developing\portfolio\style.css`
- Modify: `E:\Developing\portfolio\main.js`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Replace reveal CSS**

In `E:\Developing\portfolio\style.css`, replace:

```css
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 520ms ease, transform 520ms ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

with:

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

- [ ] **Step 2: Replace `initReveal()` in JavaScript**

In `E:\Developing\portfolio\main.js`, replace the full `initReveal()` function with:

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

- [ ] **Step 3: Run the static check**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected after Task 3:

```text
PASS uses reveal progressive enhancement
```

The `has focus-visible styles` check may still fail until Task 4.

- [ ] **Step 4: Verify no-JS visibility manually**

Temporarily rename `main.js`:

```powershell
cd 'E:\Developing\portfolio'
Rename-Item -LiteralPath '.\main.js' -NewName 'main.js.disabled'
```

Open:

```text
file:///E:/Developing/portfolio/index.html
```

Expected:

- Hero text is visible
- Skill cards are visible
- Internship, project, education, and contact content are visible when scrolling

Restore the file:

```powershell
cd 'E:\Developing\portfolio'
Rename-Item -LiteralPath '.\main.js.disabled' -NewName 'main.js'
```

## Task 4: Add Keyboard Focus Styles

**Files:**
- Modify: `E:\Developing\portfolio\style.css`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Add focus-visible CSS**

In `E:\Developing\portfolio\style.css`, add this block after the hover styles for `.button`, `.contact-card`, `.hand-card`, `.project-card`, and `.education-card`:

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

.button:focus-visible,
.contact-card:focus-visible {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 var(--line);
}
```

- [ ] **Step 2: Run the static check**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected after Task 4:

```text
PASS has focus-visible styles
All portfolio verification checks passed.
```

## Task 5: Desktop and Mobile Screenshot Verification

**Files:**
- Inspect: `E:\Developing\portfolio\index.html`
- Inspect: `E:\Developing\portfolio\style.css`
- Inspect: `E:\Developing\portfolio\main.js`

- [ ] **Step 1: Generate the desktop screenshot**

Run:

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

Expected:

- `review-desktop.png` is created
- Nav is fully visible
- Hero text and hand-drawn board are fully visible
- The hand-drawn style has not regressed into plain cards

- [ ] **Step 2: Generate the mobile screenshot**

Run:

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

Expected:

- `review-mobile.png` is created
- Nav is fully visible at 390px width
- `单文杰` is complete and not clipped
- Sticky notes stay inside the hero board
- No right-edge content is cut off

- [ ] **Step 3: Inspect screenshot dimensions**

Run:

```powershell
Add-Type -AssemblyName System.Drawing
$images = @(
  'E:\Developing\portfolio\review-desktop.png',
  'E:\Developing\portfolio\review-mobile.png'
)
foreach ($img in $images) {
  $bmp = [System.Drawing.Image]::FromFile($img)
  [pscustomobject]@{
    File = $img
    Width = $bmp.Width
    Height = $bmp.Height
    Bytes = (Get-Item -LiteralPath $img).Length
  }
  $bmp.Dispose()
}
```

Expected:

```text
review-desktop.png Width 1365 Height 900
review-mobile.png  Width 390  Height 844
```

## Task 6: Final Verification and Cleanup

**Files:**
- Modify or inspect: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`
- Modify or inspect: `E:\Developing\portfolio\style.css`
- Modify or inspect: `E:\Developing\portfolio\main.js`

- [ ] **Step 1: Run final static verification**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected:

```text
All portfolio verification checks passed.
```

- [ ] **Step 2: Clean screenshot and Edge temporary files**

Run:

```powershell
$targets = @(
  'E:\Developing\portfolio\review-desktop.png',
  'E:\Developing\portfolio\review-mobile.png',
  'E:\Developing\portfolio\.tmp-edge-desktop',
  'E:\Developing\portfolio\.tmp-edge-mobile'
)

foreach ($t in $targets) {
  if (Test-Path -LiteralPath $t) {
    $resolved = Resolve-Path -LiteralPath $t
    if ($resolved.Path.StartsWith('E:\Developing\portfolio\')) {
      Remove-Item -LiteralPath $resolved.Path -Recurse -Force
    } else {
      throw "Refusing to remove outside project: $($resolved.Path)"
    }
  }
}
```

Expected:

```text
No output, command exits successfully.
```

- [ ] **Step 3: Confirm no review artifacts remain**

Run:

```powershell
Get-ChildItem -Force -LiteralPath 'E:\Developing\portfolio' |
  Where-Object { $_.Name -match 'review-(desktop|mobile)\.png|\.tmp-edge' } |
  Select-Object Name,FullName
```

Expected:

```text
No rows returned.
```

- [ ] **Step 4: Confirm non-Git status**

Run:

```powershell
git -C 'E:\Developing\portfolio' status --short 2>&1
```

Expected if this directory remains non-Git:

```text
fatal: not a git repository (or any of the parent directories): .git
```

Report changed files instead of commit hashes.

## Self-Review

Spec coverage:

- Mobile overflow repair is covered by Task 2 and verified by Task 5 mobile screenshot.
- Reveal progressive enhancement is covered by Task 3 and verified by static checks plus no-JS manual check.
- Keyboard focus visibility is covered by Task 4 and verified by static checks.
- Verification script enhancement is covered by Task 1.
- Final static, visual, and cleanup verification is covered by Tasks 5 and 6.

Placeholder scan:

- This plan contains no unresolved placeholder markers.
- Every code change step includes exact code and exact file paths.
- The plan does not introduce a new framework or build system.

Type and naming consistency:

- CSS class names match the current implementation: `.site-nav`, `.nav-links`, `.nav-toggle`, `.sketch-name`, `.hero-board`, `.sticky-note`, `.reveal`, `.is-visible`.
- JavaScript uses `document.documentElement.classList.add("reveal-ready")`, matching the CSS selector `.reveal-ready .reveal`.
- Verification regexes match the CSS and JS names introduced in this plan.
