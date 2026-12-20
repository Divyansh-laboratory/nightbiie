// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();

  async function capture(name, width, height) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

    await new Promise((r) => setTimeout(r, 2000));

    await page.screenshot({ path: `screenshot-${name}.png`, fullPage: true });
    await context.close();
    console.log(`captured ${name}`);
  }

  await capture('desktop', 1360, 900);
  await capture('mobile', 390, 844);

  await browser.close();
})();
