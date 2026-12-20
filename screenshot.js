// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();

  async function capture(name, width, height, selector = null) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

    // Inject styles to disable animations, transitions, and reveal effects
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `
    });

    if (selector) {
      const element = await page.$(selector);
      if (element) {
        await element.screenshot({ path: `screenshot-${name}.png` });
        console.log(`captured section ${name} via ${selector}`);
      } else {
        console.log(`selector ${name} not found, capturing full page`);
        await page.screenshot({ path: `screenshot-${name}.png`, fullPage: true });
      }
    } else {
      await page.screenshot({ path: `screenshot-${name}.png`, fullPage: true });
      console.log(`captured full page ${name}`);
    }
    await context.close();
  }

  await capture('desktop', 1360, 900);
  await capture('mobile', 390, 844);

  await browser.close();
})();
