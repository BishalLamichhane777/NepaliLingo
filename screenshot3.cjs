const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch();

  // 1440
  const p1 = await browser.newPage();
  await p1.setViewportSize({ width: 1440, height: 900 });
  await p1.goto('http://localhost:5174/');
  await p1.waitForTimeout(1000);
  await p1.evaluate(() => window.scrollBy(0, 2200));
  await p1.waitForTimeout(700);
  await p1.screenshot({ path: 'ch3-1440.png' });

  // 360
  const p2 = await browser.newPage();
  await p2.setViewportSize({ width: 360, height: 800 });
  await p2.goto('http://localhost:5174/');
  await p2.waitForTimeout(1000);
  await p2.evaluate(() => window.scrollBy(0, 3200));
  await p2.waitForTimeout(700);
  await p2.screenshot({ path: 'ch3-360.png' });

  await browser.close();
  console.log('done');
})();
