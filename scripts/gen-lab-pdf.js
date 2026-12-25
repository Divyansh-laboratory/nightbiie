/* eslint-disable @typescript-eslint/no-require-imports -- CJS dev helper script */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT_DIR = 'C:/Users/divya/NightBite/lab-screenshots';
const log = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'lab-log.json'), 'utf8'));

// Group steps by Question
const questions = [
  { title: 'Lab 1 - Question 1: College Database (Student Table)', steps: log.slice(0, 9) },
  { title: 'Lab 1 - Question 2: Company Database (Employee Table)', steps: log.slice(9, 18) },
  { title: 'Lab 2 - Question 1: Hospital Database (DDL Practice)', steps: log.slice(18, 30) },
  { title: 'Lab 2 - Question 2: OnlineShopping Database (DDL Practice)', steps: log.slice(30, 43) }
];

function esc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

let html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cascadia+Code&display=swap');
    body { background: #fff; margin: 0; padding: 0; font-family: sans-serif; }
    .page {
      width: 210mm;
      height: 297mm;
      padding: 20mm;
      box-sizing: border-box;
      page-break-after: always;
      background: #000;
      color: #fff;
      display: flex;
      flex-direction: column;
    }
    .header { border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 20px; color: #aaa; font-size: 14px; }
    .question-title { color: #38bdf8; font-size: 22px; margin-bottom: 30px; font-weight: bold; border-left: 4px solid #38bdf8; padding-left: 15px; }
    .terminal {
      font-family: 'Cascadia Code', 'Consolas', monospace;
      font-size: 13px;
      line-height: 1.4;
      white-space: pre-wrap;
      word-break: break-all;
      background: #000;
      padding: 15px;
      border: 1px solid #222;
      border-radius: 4px;
      margin-bottom: 25px;
    }
    .prompt { color: #fff; }
    .sql { color: #fff; font-weight: bold; }
    .output { color: #ccc; }
    .footer { margin-top: auto; text-align: center; color: #555; font-size: 12px; }
  </style>
</head>
<body>
`;

questions.forEach((q, qIdx) => {
  // We want exactly 4 pages per question as requested.
  const totalPagesPerQuestion = 4;
  const stepsPerPage = Math.ceil(q.steps.length / totalPagesPerQuestion);

  for (let pIdx = 0; pIdx < totalPagesPerQuestion; pIdx++) {
    const start = pIdx * stepsPerPage;
    const end = start + stepsPerPage;
    const pageSteps = q.steps.slice(start, end);

    html += `<div class="page">`;
    html += `<div class="header">MySQL Lab Assignment | Question ${qIdx + 1} | Page ${pIdx + 1} of 4</div>`;

    if (pIdx === 0) {
      html += `<div class="question-title">${esc(q.title)}</div>`;
    }

    pageSteps.forEach(s => {
      html += `<div class="terminal">`;
      html += `<span class="prompt">mysql&gt; </span><span class="sql">${esc(s.sql)}</span>\n`;
      html += `<span class="output">${esc(s.output)}</span>\n`;
      html += `<span class="prompt">mysql&gt; </span>`;
      html += `</div>`;
    });

    html += `<div class="footer">Student Lab Report | SQL Documentation</div>`;
    html += `</div>`;
  }
});

html += `</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html);

  const pdfPath = path.join(OUT_DIR, 'MySQL_Lab_Report.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  await browser.close();
  console.log('PDF Generated:', pdfPath);
})();
