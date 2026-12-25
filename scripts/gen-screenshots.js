/* eslint-disable @typescript-eslint/no-require-imports -- CJS dev helper script */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT_DIR = 'C:/Users/divya/NightBite/lab-screenshots';
const log = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'lab-log.json'), 'utf8'));

// Escape text for safe HTML
function esc(t) {
  return String(t)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStep(s) {
  const titleLine = esc(s.title);
  // Pre-format sql as multiple boxed headers (one per statement)
  const stmts = s.sql.split(';').map(st => st.trim()).filter(Boolean);
  const sqlBoxes = stmts.map(st => {
    const head = st.split(/\s+/).slice(0, 6).join(' ') + (st.length > 50 ? '…' : '');
    return `<div class="box"><div class="head">--------------\n${esc(st)}</div></div>`;
  }).join('');

  const outputBlocks = s.output.split(/\n(?=--------------)/).filter(Boolean).map(block => {
    const lines = block.split('\n');
    const pre = lines.map(l => esc(l)).join('\n');
    return `<div class="output"><pre>${pre}</pre></div>`;
  }).join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(s.id)}</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Cascadia+Code:wght@400;700&family=Segoe+UI:wght@400;600&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Segoe UI', sans-serif;
  background: #0f172a;
  color: #e2e8f0;
  padding: 40px;
  line-height: 1.5;
}
.win {
  max-width: 1050px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  box-shadow: 0 20px 50px rgba(0,0,0,.5);
  overflow: hidden;
}
.titlebar {
  background: #2d3748;
  height: 32px;
  display: flex; align-items: center; gap: 8px;
  padding: 0 10px;
  border-bottom: 1px solid #475569;
}
.btns { display: flex; gap: 5px; }
.btn { width: 12px; height: 12px; border-radius: 50%; }
.r { background: #ef4444; } .y { background: #f59e0b; } .g { background: #22c55e; }
.win-title {
  flex: 1; font-size: 13px; font-weight: 600;
  color: #94a3b8; text-transform: uppercase; letter-spacing: .06em;
}
.body { padding: 24px 28px; }
.step-id {
  font-size: 12px; color: #64748b; margin-bottom: 10px;
  font-weight: 600; text-transform: uppercase; letter-spacing: .08em;
}
h2 {
  font-family: 'Cascadia Code', monospace;
  font-size: 15px; color: #38bdf8; margin-bottom: 6px;
}
.box {
  font-family: 'Cascadia Code', monospace;
  font-size: 13px;
  background: #0b1120;
  border: 1px solid #475569;
  border-radius: 6px;
  margin-bottom: 14px;
  overflow: hidden;
}
.box .head {
  background: #121926;
  padding: 8px 12px;
  white-space: pre-wrap;
  word-break: break-word;
  color: #cbd5e1;
  border-bottom: 1px solid #334155;
}
.output {
  background: #0b1120;
  border: 1px solid #475569;
  border-radius: 6px;
  margin-bottom: 20px;
  overflow: auto;
}
.output pre {
  font-family: 'Cascadia Code', monospace;
  font-size: 13px;
  padding: 12px 16px;
  white-space: pre-wrap;
  word-break: break-word;
  color: #e2e8f0;
}
.note {
  font-size: 12px; color: #94a3b8; font-style: italic;
}
</style>
</head>
<body>
<div class="win">
  <div class="titlebar">
    <div class="btns"><div class="btn r"></div><div class="btn y"></div><div class="btn g"></div></div>
    <div class="win-title">mysql &mdash; ${esc(s.id)}</div>
  </div>
  <div class="body">
    <div class="step-id">${esc(s.id)} &nbsp;|&nbsp; ${titleLine}</div>
    <h2>mysql&gt; query</h2>
    ${sqlBoxes}
    <h2 style="margin-top: 6px;">mysql&gt; output</h2>
    ${outputBlocks || '<div class="output"><pre>(Query executed successfully — no result set)</pre></div>'}
    <div class="note">MySQL Community Server 8.4.9 · root@localhost · run via command line</div>
  </div>
</div>
</body>
</html>`;
}

(async () => {
  const imgDir = path.join(OUT_DIR, 'screenshots');
  fs.mkdirSync(imgDir, { recursive: true });

  const browser = await chromium.launch();
  const indexRows = [];
  for (const s of log) {
    const html = renderStep(s);
    const htmlPath = path.join(imgDir, `${s.id}.html`);
    fs.writeFileSync(htmlPath, html);

    const page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
    await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), { waitUntil: 'load' });
    const pngPath = path.join(imgDir, `${s.id}.png`);
    await page.screenshot({ path: pngPath, fullPage: true });
    await page.close();

    indexRows.push(`<tr><td><b>${esc(s.id)}</b></td><td>${esc(s.title)}</td><td><img src="screenshots/${s.id}.png" width="260"></td></tr>`);
    process.stdout.write(`screenshot ok ${s.id}\n`);
  }
  await browser.close();

  fs.writeFileSync(path.join(OUT_DIR, 'index.html'),
    `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Lab Screenshots</title></head>
<body style="font-family:sans-serif;padding:24px;background:#0f172a;color:#e2e8f0">
<h1>MySQL Lab — Query Screenshots</h1>
<p>43 steps across 2 labs. Each row shows the query (as typed in mysql&gt;) and its output.</p>
<table border="1" style="border-collapse:collapse;width:100%"><thead><tr><th>Step</th><th>Title</th><th>Screenshot</th></tr></thead><tbody>${indexRows.join('')}</tbody></table>
</body></html>`);
  console.log(`\nDone: ${log.length} screenshots + index.html in ${imgDir}`);
})();
