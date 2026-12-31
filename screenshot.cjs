const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch();

  // 360 top
  const p1 = await browser.newPage();
  await p1.setViewportSize({ width: 360, height: 800 });
  await p1.goto('http://localhost:5174/');
  await p1.waitForTimeout(900);
  await p1.screenshot({ path: 'nav-360-top.png' });

  // 360 scrolled
  await p1.evaluate(() => window.scrollTo(0, 300));
  await p1.waitForTimeout(600);
  await p1.screenshot({ path: 'nav-360-scrolled.png' });

  // 1440 top
  const p2 = await browser.newPage();
  await p2.setViewportSize({ width: 1440, height: 900 });
  await p2.goto('http://localhost:5174/');
  await p2.waitForTimeout(900);
  await p2.screenshot({ path: 'nav-1440-top.png' });

  // 1440 scrolled
  await p2.evaluate(() => window.scrollTo(0, 300));
  await p2.waitForTimeout(600);
  await p2.screenshot({ path: 'nav-1440-scrolled.png' });

  await browser.close();
  console.log('done');
})();
