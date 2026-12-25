/* eslint-disable @typescript-eslint/no-require-imports -- CJS dev helper script */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT_DIR = 'C:/Users/divya/NightBite/lab-screenshots';
const log = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'lab-log.json'), 'utf8'));

const HTML_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/xterm@5.3.0/css/xterm.css" />
  <script src="https://cdn.jsdelivr.net/npm/xterm@5.3.0/lib/xterm.js"></script>
  <style>
    body { background: #000; margin: 0; padding: 0; overflow: hidden; }
    #terminal { width: 100vw; height: 100vh; }
  </style>
</head>
<body>
  <div id="terminal"></div>
  <script>
    const term = new Terminal({ fontSize: 16, fontFamily: 'Consolas, monospace', theme: { background: '#000000' } });
    term.open(document.getElementById('terminal'));
    // Inject content
    const content = \`__CONTENT__\`;
    term.write(content);
  </script>
</body>
</html>
`;

(async () => {
  const imgDir = path.join(OUT_DIR, 'screenshots_raw');
  fs.mkdirSync(imgDir, { recursive: true });

  const browser = await chromium.launch();
  for (const s of log) {
    // Escape for JS string
    const escapedContent = (s.sql + '\\r\\n' + s.output + '\\r\\n' + 'mysql> ').replace(/`/g, '\\`').replace(/\$/g, '\\$').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\r\\n');
    const html = HTML_TEMPLATE.replace('__CONTENT__', escapedContent);
    const htmlPath = path.join(imgDir, `${s.id}.html`);
    fs.writeFileSync(htmlPath, html);

    const page = await browser.newPage({ viewport: { width: 1000, height: 600 } });
    await page.goto('file:///' + htmlPath.replace(/\\/g, '/'));
    await new Promise(r => setTimeout(r, 500)); // wait for xterm render
    await page.screenshot({ path: path.join(imgDir, `${s.id}.png`) });
    await page.close();
    process.stdout.write(`screenshot raw ${s.id}\n`);
  }
  await browser.close();
  console.log('Done.');
})();
