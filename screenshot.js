// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();

  async function capture(name, width, height) {
    // Emulate reduced motion so Framer `whileInView` reveals render at final
    // state (no opacity:0 blanks) — a faithful, fully-styled full-page shot.
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    // Scroll through the page to trigger all Framer useInView observers
    await page.evaluate(async () => {
      const delay = ms => new Promise(r => setTimeout(r, ms));
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await delay(150);
      }
      window.scrollTo(0, 0);
      await delay(400);
    });
    await page.screenshot({ path: `screenshot-${name}.png`, fullPage: true });
    await context.close();
    console.log(`captured ${name}`);
  }

  await capture('desktop', 1280, 800);
  await capture('mobile', 390, 844);

  await browser.close();
})();
