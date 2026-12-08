/* oxlint-disable eslint/no-underscore-dangle -- Reuse the real Vue app context. */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE });
const page = await browser.newPage();
const icons = ['mdi:monitor-dashboard', 'mdi:cog-outline', 'mdi:clipboard-check-outline', 'mdi:menu'];
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.route(/https:\/\/(api\.iconify\.design|api\.simplesvg\.com|api\.unisvg\.com)\//, route => route.abort());
await page.route('**/dev-api/**', route => {
  const path = new URL(route.request().url()).pathname;
  const status = path.endsWith('/auth/refresh') ? 401 : 200;
  const data = path.endsWith('/captcha/image') ? {} : [];
  return route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify({ code: status === 401 ? 401 : 0, data })
  });
});
try {
  await page.goto(`${process.env.TEST_BASE_URL || 'http://localhost:5173'}/login`);
  await page.waitForFunction(() => document.querySelector('#app')?.hasAttribute('data-v-app'));
  await page.evaluate(async names => {
    const { h, render } = await import('/node_modules/.vite/deps/vue.js');
    const { default: SvgIcon } = await import('/src/components/custom/svg-icon.vue');
    const { getGlobalMenusByAuthRoutes } = await import('/src/store/modules/route/shared.ts');
    const { NMenu } = await import('/node_modules/.vite/deps/naive-ui.js');
    const menus = getGlobalMenusByAuthRoutes(
      names.map((icon, index) => ({
        name: `menu-${index}`,
        path: `/menu-${index}`,
        meta: { title: icon, icon }
      }))
    );
    const node = h('div', [h(NMenu, { options: menus }), h(SvgIcon, { localIcon: 'menu-system' })]);
    node.appContext = document.querySelector('#app').__vue_app__._context;
    const container = document.createElement('div');
    container.id = 'menu-icons-test';
    document.body.append(container);
    render(node, container);
  }, icons);
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll('#menu-icons-test .n-menu-item-content__icon svg')].filter(
        svg => svg.children.length > 0
      ).length === 4,
    undefined,
    { timeout: 5000 }
  );
  assert.equal(await page.locator('#menu-icons-test use').getAttribute('xlink:href'), '#icon-local-menu-system');
  assert.deepEqual(errors, []);
  console.log('PASS: real route menu icons render with Iconify APIs blocked; local SVG icons remain available');
} finally {
  await browser.close();
}
