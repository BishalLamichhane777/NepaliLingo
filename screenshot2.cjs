const { chromium } = require('playwright-core');
(async () => {
  const browser = await chromium.launch();

  // 1440 - channels section
  const p1 = await browser.newPage();
  await p1.setViewportSize({ width: 1440, height: 900 });
  await p1.goto('http://localhost:5174/');
  await p1.waitForTimeout(1200);
  // scroll to channels section
  await p1.evaluate(() => {
    const el = document.querySelector('[data-section="channels"]') || 
               Array.from(document.querySelectorAll('section')).find(s => s.textContent?.includes('one place'));
    el?.scrollIntoView();
  });
  await p1.waitForTimeout(800);
  await p1.screenshot({ path: 'channels-1440.png' });

  // 360 - channels section
  const p2 = await browser.newPage();
  await p2.setViewportSize({ width: 360, height: 800 });
  await p2.goto('http://localhost:5174/');
  await p2.waitForTimeout(1200);
  await p2.evaluate(() => {
    const el = Array.from(document.querySelectorAll('section')).find(s => s.textContent?.includes('one place'));
    el?.scrollIntoView();
  });
  await p2.waitForTimeout(800);
  await p2.screenshot({ path: 'channels-360.png' });

  await browser.close();
  console.log('done');
})();
