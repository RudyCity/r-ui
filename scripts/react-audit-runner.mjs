// Real-React runtime audit for references/r-ui-compound-components.tsx.
// Copied into a temp fixture by scripts/react-audit.mjs and executed with
// Node + puppeteer-core against the bundled fixture app in Chrome.
// Usage: node react-audit-runner.mjs <app.html> [browser-exe]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const appPath = process.argv[2];
const browserExeArg = process.argv[3];
if (!appPath) {
  console.error('usage: node react-audit-runner.mjs <app.html> [browser-exe]');
  process.exit(2);
}
const candidates = [
  browserExeArg,
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const executablePath = candidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) {
  console.error('no Chrome/Edge executable found (set CHROME_PATH)');
  process.exit(2);
}

const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  defaultViewport: { width: 900, height: 800 },
  args: ['--force-device-scale-factor=1', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
const pageErrors = [];
page.on('pageerror', (err) => pageErrors.push(err.message));
await page.goto(`file://${appPath.replace(/\\/g, '/')}`, { waitUntil: 'load', timeout: 30000 });
await page.waitForSelector('#fixture-select button', { timeout: 10000 });
await new Promise((r) => setTimeout(r, 300));

let fails = 0;
const check = (name, cond, extra = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? ` — ${extra}` : ''}`);
  if (!cond) fails += 1;
};
const text = (selector) => page.$eval(selector, (el) => el.textContent || '');
const selectedOptionText = (section) =>
  page.$eval(`${section} [role="option"][aria-selected="true"]`, (el) => el.textContent.trim()).catch(() => '(none)');

// ---------- Select (compound) ----------
const selectTrigger = '#fixture-select button[role="combobox"]';
await page.focus(selectTrigger);
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 200));
const selectOpened = await page.$eval(selectTrigger, (el) => el.getAttribute('aria-expanded') === 'true');
check('Select: Enter on trigger opens listbox', selectOpened);
await page.keyboard.press('ArrowDown');
await new Promise((r) => setTimeout(r, 150));
const selectDescendant = await page.$eval(selectTrigger, (el) => el.getAttribute('aria-activedescendant') || '');
check(
  'Select: ArrowDown advances aria-activedescendant to next option (us)',
  selectDescendant.endsWith('-opt-us'),
  selectDescendant || '(empty)',
);
await page.keyboard.press('ArrowUp');
await new Promise((r) => setTimeout(r, 150));
const descendantAfterUp = await page.$eval(selectTrigger, (el) => el.getAttribute('aria-activedescendant') || '');
check('Select: ArrowUp returns aria-activedescendant to eu', descendantAfterUp.endsWith('-opt-eu'), descendantAfterUp || '(empty)');
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 200));
check('Select: Enter selects Europe (value=eu)', (await text('#selectValue')) === 'eu', await text('#selectValue'));

// Re-open and select second option via keyboard only
await page.focus(selectTrigger);
await page.keyboard.press('ArrowDown'); // open (if closed) / move
await page.keyboard.press('ArrowDown');
await new Promise((r) => setTimeout(r, 150));
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 200));
const secondValue = await text('#selectValue');
check('Select: ArrowDown x2 + Enter selects a different option', secondValue !== 'eu', secondValue);

// ---------- SearchableSelect ----------
const searchTrigger = '#fixture-searchable button[role="combobox"]';
await page.click(searchTrigger);
await new Promise((r) => setTimeout(r, 200));
const searchInput = '#fixture-searchable input[type="text"]';
await page.focus(searchInput);
await page.keyboard.type('rafi');
await new Promise((r) => setTimeout(r, 200));
await page.keyboard.press('ArrowDown');
await new Promise((r) => setTimeout(r, 150));
const descendantAfterArrow = await page.$eval(searchInput, (el) => el.getAttribute('aria-activedescendant') || '');
check('SearchableSelect: ArrowDown sets aria-activedescendant', descendantAfterArrow.length > 0, descendantAfterArrow || '(empty)');
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 200));
check('SearchableSelect: Enter selects Rafi (value=rafi)', (await text('#searchableValue')) === 'rafi', await text('#searchableValue'));

// ---------- DatePicker ----------
await page.click('#fixture-datepicker button[aria-haspopup="dialog"]');
await page.waitForSelector('#fixture-datepicker [role="dialog"]', { timeout: 5000 });
const day15 = await page.evaluateHandle(() => {
  const btns = Array.from(document.querySelectorAll('#fixture-datepicker .r-ui-calendar-day'));
  return btns.find((b) => b.textContent.trim() === '15' && !b.classList.contains('is-outside')) || null;
});
await day15.asElement().focus();
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 200));
check('DatePicker: Enter on day 15 selects 2026-12-15', (await text('#dateValue')) === '2026-12-15', await text('#dateValue'));

// ---------- CommandPalette ----------
await page.click('#openPaletteBtn');
await page.waitForSelector('.r-ui-command input, input[role="combobox"]', { timeout: 5000 });
await page.keyboard.type('bill');
await new Promise((r) => setTimeout(r, 250));
await page.keyboard.press('ArrowDown'); // only one match; must stay valid
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 250));
check('CommandPalette: type "bill" + Enter runs Billing & quota', (await text('#paletteValue')).includes('billing'), await text('#paletteValue'));

// ---------- DataTable keyboard sorting ----------
const firstNode = () => page.$eval('#fixture-datatable tbody tr td:first-child', (el) => el.textContent.trim());
const initialFirst = await firstNode();
const sortableHeader = await page.$('#fixture-datatable th.is-sortable');
const focusable = await page.evaluate((el) => {
  const btn = el.querySelector('button');
  (btn || el).focus();
  return document.activeElement === btn || document.activeElement === el;
}, sortableHeader);
check('DataTable: sortable header is keyboard-focusable', Boolean(focusable), `active=${await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 30))}`);
await page.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 200));
const afterFirst = await firstNode();
check('DataTable: Enter on header toggles sort (first row changes)', afterFirst !== initialFirst, `${initialFirst} -> ${afterFirst}`);
const ariaSort = await page.$eval('#fixture-datatable th[aria-sort]', (el) => el.getAttribute('aria-sort')).catch(() => null);
check('DataTable: th exposes aria-sort', ariaSort === 'ascending' || ariaSort === 'descending', String(ariaSort));

check('no page JS errors during React audit', pageErrors.length === 0, pageErrors.slice(0, 2).join(' | '));
console.log(`\nReact audit failures: ${fails}`);
await browser.close();
process.exit(fails ? 1 : 0);
