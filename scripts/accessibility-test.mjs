import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { preview } from 'vite';
import { writeFile } from 'node:fs/promises';
const server = await preview({ preview: { host: '127.0.0.1', port: 4173, strictPort: true } });
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
  for (const name of ['Dashboard', 'Inventory', 'Suggestions', 'Menu', 'Waste & savings', 'Settings']) {
    if (name !== 'Dashboard') await page.getByRole('button', { name, exact: true }).click();
    await page.waitForTimeout(100);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    results.push({ page: name, violations: r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })) });
  }
  await page.getByRole('button', { name: 'Visit our website', exact: false }).click();
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  results.push({ page: 'Marketing', violations: r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })) });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: '.cache/qa/marketing-mobile.png', fullPage: true });
  for (const width of [360, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) console.log('OVERFLOW Marketing', width, await page.evaluate(() => document.documentElement.scrollWidth));
  }
  await page.getByRole('button', { name: 'Open demo', exact: false }).last().click();
  for (const width of [360, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const name of ['Dashboard', 'Inventory', 'Suggestions', 'Menu', 'Waste & savings', 'Settings']) {
      if (width <= 900) await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      await page.getByRole('button', { name, exact: true }).click();
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) console.log('OVERFLOW', name, width, await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, bad: [...document.querySelectorAll('.app-content *')].filter(e => e.getBoundingClientRect().right > innerWidth + 2 && getComputedStyle(e).position !== 'fixed').slice(0, 6).map(e => [e.className, e.getBoundingClientRect().right]) })));
    }
  }
  await writeFile('.cache/qa/accessibility-results.json', JSON.stringify(results, null, 2));
  for (const r of results) console.log(r.page, r.violations.map(v => ({ id: v.id, count: v.nodes.length, first: v.nodes.slice(0, 3) })));
} finally { await browser.close(); await new Promise(resolve => server.httpServer.close(resolve)); }
