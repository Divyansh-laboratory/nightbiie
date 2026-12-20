// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
  const results = [];

  async function check(name, fn) {
    try {
      const cond = await fn();
      results.push({ name, pass: cond });
      process.stdout.write(`${cond ? 'PASS' : 'FAIL'}: ${name}\n`);
    } catch (e) {
      results.push({ name, pass: false, error: e.message });
      process.stdout.write(`FAIL: ${name} (${e.message})\n`);
    }
  }

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  await check('clock IST label', () => page.locator('text=NIGHTBITE CLOCK · IST').count().then(c => c > 0));
  await check('clock preview button', async () => {
    const openBtn = await page.locator('text=Preview open').count();
    const liveBtn = await page.locator('text=Live time').count();
    return openBtn > 0 || liveBtn > 0;
  });

  // Category chip: click Bakery, expect bakery items only (3 products: bun, cro, loaf)
  await check('category chips: Bakery filter shows bakery items only', async () => {
    await page.getByRole('button', { name: 'All' }).first().click();
    await page.waitForTimeout(600);
    const before = await page.locator('h3').all();
    await page.getByRole('button', { name: 'Bakery' }).first().click();
    await page.waitForTimeout(600);
    const after = await page.locator('h3').all();
    // Bakery should show fewer products (3) than All (6)
    return after.length < before.length;
  });

  // Delivery toggle changes handoff text
  await check('Pickup/Delivery toggle changes handoff text', async () => {
    await page.getByRole('button', { name: 'Delivery' }).first().click();
    await page.waitForTimeout(600);
    return page.locator('text=Local delivery · where eligible').count().then(c => c > 0);
  });

  // Reserve button decrements stock and shows Reserved ✓
  await check('Reserve button present', () => page.getByRole('button', { name: 'Reserve' }).count().then(c => c > 0));
  await check('Reserve shows Reserved ✓ after clicking', async () => {
    await page.getByRole('button', { name: 'Pickup' }).first().click();
    await page.waitForTimeout(600);
    const btn = page.getByRole('button', { name: 'Reserve' }).first();
    if ((await btn.count()) === 0) return false;
    await btn.click();
    await page.waitForTimeout(600);
    return page.locator('text=Reserved ✓').count().then(c => c > 0);
  });

  // Flow step chip updates panel text
  await check('Flow step chip updates panel text', async () => {
    await page.getByRole('button', { name: '2 · Set the handoff' }).first().click();
    await page.waitForTimeout(600);
    return page.locator('text=Pickup first, delivery if it works').count().then(c => c > 0);
  });

  // Role-aware waitlist: hungry role shows Email input
  await check('Hungry role shows Email input', async () => {
    await page.getByRole('button', { name: /hungry at 10/ }).first().click();
    await page.waitForTimeout(600);
    return page.locator('input[placeholder="Email"]').count().then(c => c > 0);
  });

  // Honeypot field present
  await check('Honeypot field present', () => page.locator('input[name="website"]').count().then(c => c > 0));

  // Footer links to Privacy/Terms/Contact
  await check('Footer links Privacy/Terms/Contact', async () => {
    const p = await page.locator('footer a:has-text("Privacy")').count();
    const t = await page.locator('footer a:has-text("Terms")').count();
    const c = await page.locator('footer a:has-text("Contact")').count();
    return p > 0 && t > 0 && c > 0;
  });

  // No monospace fonts on page
  await check('No font-mono on page', () => page.locator('.font-mono').count().then(c => c === 0));

  const fails = results.filter(r => !r.pass);
  process.stdout.write(`\n${fails.length} failure(s): ${fails.map(r => r.name).join(', ') || 'none'}\n`);
  await browser.close();
  process.exit(fails.length ? 1 : 0);
})();
