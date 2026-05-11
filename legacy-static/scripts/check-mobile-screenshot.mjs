import { existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = process.cwd();
const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const screenshotPath = resolve(root, "mobile-layout-check.png");
const profilePath = resolve(root, ".tmp-edge-mobile-layout-check");
const pageUrl = `file:///${resolve(root, "index.html").replaceAll("\\", "/")}`;

function cleanup() {
  for (const path of [screenshotPath, profilePath]) {
    if (existsSync(path)) {
      rmSync(path, { recursive: true, force: true });
    }
  }
}

cleanup();

const result = spawnSync(
  edgePath,
  [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    `--user-data-dir=${profilePath}`,
    `--screenshot=${screenshotPath}`,
    "--window-size=390,844",
    pageUrl,
  ],
  {
    encoding: "utf8",
  },
);

if (result.error) {
  cleanup();
  throw result.error;
}

if (result.status !== 0) {
  console.error(result.stderr);
  cleanup();
  process.exit(result.status ?? 1);
}

const script = `
Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Bitmap]::FromFile(${JSON.stringify(screenshotPath)})
$edgeHits = @()
for ($x = $bmp.Width - 8; $x -lt $bmp.Width; $x++) {
  for ($y = 0; $y -lt [Math]::Min(760, $bmp.Height); $y++) {
    $p = $bmp.GetPixel($x, $y)
    if (($p.R + $p.G + $p.B) -lt 180) {
      $edgeHits += [pscustomobject]@{ X = $x; Y = $y; R = $p.R; G = $p.G; B = $p.B }
      break
    }
  }
}
$result = [pscustomobject]@{
  Width = $bmp.Width
  Height = $bmp.Height
  DarkRightEdgeColumns = (($edgeHits | Select-Object -ExpandProperty X -Unique) -join ',')
  EdgeHitCount = $edgeHits.Count
}
$bmp.Dispose()
$result | ConvertTo-Json -Compress
`;

const analysis = spawnSync("powershell", ["-NoProfile", "-Command", script], {
  encoding: "utf8",
});

cleanup();

if (analysis.status !== 0) {
  console.error(analysis.stderr);
  process.exit(analysis.status ?? 1);
}

const report = JSON.parse(analysis.stdout.trim());
console.log(JSON.stringify(report, null, 2));

if (report.EdgeHitCount > 0) {
  console.error("Mobile screenshot has dark content touching the right edge.");
  process.exit(1);
}

console.log("Mobile screenshot keeps dark content away from the right edge.");
