const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch();

  // 1440 — full section screenshot
  const p1 = await browser.newPage();
  await p1.setViewportSize({ width: 1440, height: 900 });
  await p1.goto('http://localhost:5174/');
  await p1.waitForTimeout(1200);
  const box1 = await p1.evaluate(() => {
    const el = Array.from(document.querySelectorAll('section'))
      .find(s => s.textContent?.includes('one place') || s.textContent?.includes('All your DMs'));
    if (el) { el.scrollIntoView(); return el.getBoundingClientRect(); }
    return null;
  });
  await p1.waitForTimeout(600);
  await p1.screenshot({ path: 'ch4-1440.png', fullPage: false });

  // 360 — scroll to section
  const p2 = await browser.newPage();
  await p2.setViewportSize({ width: 360, height: 800 });
  await p2.goto('http://localhost:5174/');
  await p2.waitForTimeout(1200);
  await p2.evaluate(() => {
    const el = Array.from(document.querySelectorAll('section'))
      .find(s => s.textContent?.includes('one place') || s.textContent?.includes('All your DMs'));
    el?.scrollIntoView({ block: 'start' });
  });
  await p2.waitForTimeout(600);
  await p2.screenshot({ path: 'ch4-360.png' });

  await browser.close();
  console.log('done');
})();
