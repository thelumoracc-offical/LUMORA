import { chromium } from 'playwright';

const url = process.argv[2] || 'https://thelumora.cc/';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const errors = [];

page.on('pageerror', (e) => errors.push(`PAGE: ${e.message}\n${e.stack || ''}`));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`CON: ${m.text()}`);
});

await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(10000);

const state = await page.evaluate(() => {
  const root = document.getElementById('root');
  const loader = document.querySelector('.loader-screen');
  return {
    childCount: root?.childElementCount ?? 0,
    text: root?.innerText?.trim().slice(0, 400) ?? '',
    hasLoader: Boolean(loader),
    loaderDisplay: loader ? getComputedStyle(loader).display : null,
    loaderOpacity: loader ? getComputedStyle(loader).opacity : null,
    title: document.title,
  };
});

console.log('URL', url);
console.log('STATE', JSON.stringify(state, null, 2));
console.log('ERRORS', JSON.stringify(errors, null, 2));

await browser.close();
