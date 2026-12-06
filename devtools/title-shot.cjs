// One-off: capture the title screen to verify the CAMPAIGN menu subtitle.
const { chromium } = require('/home/hatch/workspace/pwtest2/node_modules/playwright-core');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch({ executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://localhost:8081/index.html?seed=7', { waitUntil: 'load' });
  await sleep(600);
  await page.screenshot({ path: 'devtools/title-v86.jpg', type: 'jpeg', quality: 80 });
  await browser.close();
  console.log('captured');
})();
