import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const tempDir = mkdtempSync(join(tmpdir(), "portfolio-layout-"));
const reportPath = join(tempDir, "layout-report.json");
const htmlPath = resolve(root, "index.html").replaceAll("\\", "/");

const harness = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>html,body{margin:0}</style>
</head>
<body>
  <iframe id="page" src="file:///${htmlPath}" style="width:390px;height:844px;border:0"></iframe>
  <script>
    const reportPath = ${JSON.stringify(reportPath.replaceAll("\\", "\\\\"))};
    const iframe = document.getElementById("page");
    iframe.addEventListener("load", async () => {
      await new Promise((resolve) => setTimeout(resolve, 250));
      const doc = iframe.contentDocument;
      const win = iframe.contentWindow;
      const root = doc.documentElement;
      const body = doc.body;
      const selectors = [
        ".site-nav",
        ".hero",
        ".hero-copy",
        ".hero-lead",
        ".hero-visual",
        ".identity-block",
        ".signal-list",
        ".contact-panel"
      ];
      const elements = selectors.flatMap((selector) =>
        Array.from(doc.querySelectorAll(selector)).map((el, index) => {
          const rect = el.getBoundingClientRect();
          return {
            selector,
            index,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            text: (el.textContent || "").trim().slice(0, 80)
          };
        })
      );
      const report = {
        viewportWidth: win.innerWidth,
        documentClientWidth: root.clientWidth,
        documentScrollWidth: root.scrollWidth,
        bodyClientWidth: body.clientWidth,
        bodyScrollWidth: body.scrollWidth,
        overflowingElements: elements.filter((item) => item.left < -1 || item.right > win.innerWidth + 1),
        elements
      };
      document.body.textContent = JSON.stringify(report);
    });
  </script>
</body>
</html>`;

const harnessPath = join(tempDir, "harness.html");
writeFileSync(harnessPath, harness, "utf8");

const result = spawnSync(
  edgePath,
  [
    "--headless",
    "--disable-gpu",
    "--disable-web-security",
    "--allow-file-access-from-files",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=2000",
    "--dump-dom",
    `file:///${harnessPath.replaceAll("\\", "/")}`,
  ],
  {
    encoding: "utf8",
  },
);

try {
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    console.error(result.stderr);
    process.exit(result.status ?? 1);
  }

  const match = result.stdout.match(/<body>(.*?)<\/body>/s);
  if (!match) {
    console.error("Could not find layout report in Edge output.");
    process.exit(1);
  }

  const text = match[1]
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .trim();
  const report = JSON.parse(text);
  console.log(JSON.stringify(report, null, 2));

  const hasDocumentOverflow = report.documentScrollWidth > report.documentClientWidth;
  const hasBodyOverflow = report.bodyScrollWidth > report.bodyClientWidth;
  const hasElementOverflow = report.overflowingElements.length > 0;

  if (hasDocumentOverflow || hasBodyOverflow || hasElementOverflow) {
    console.error("Mobile layout overflow detected.");
    process.exit(1);
  }

  console.log("Mobile layout fits within 390px viewport.");
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
