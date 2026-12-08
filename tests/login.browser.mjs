import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const errors = [];
const loginRequests = [];
const site = {
  SITE_TITLE: 'Asw智能开发一体化平台',
  SITE_DESCRIPTION: '最好用的全栈开发框架',
  SITE_COPYRIGHT: 'Copyright © 2026 Asw智能开发一体化平台 版权所有',
  SITE_LOGO: '/logo.svg',
  SITE_FAVICON: '/favicon.ico'
};
page.on('pageerror', error => errors.push(error.message));
await page.route('**/dev-api/**', async route => {
  const path = new URL(route.request().url()).pathname.replace('/dev-api', '');
  let data = [];
  let status = 200;
  let code = 0;
  if (path === '/auth/refresh') {
    status = 401;
    code = 401;
  } else if (path === '/captcha/image') data = {};
  else if (path === '/system/common/dict/option/site') {
    data = Object.entries(site).map(([label, value]) => ({ label, value }));
  } else if (path === '/auth/login') {
    loginRequests.push(JSON.parse(route.request().postData()));
    code = 400;
  }
  await route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify({ code, data, msg: code === 400 ? '测试登录失败' : 'ok' })
  });
});

const base = process.env.TEST_BASE_URL || 'http://localhost:5173';
const artifacts = process.env.FILE_TEST_ARTIFACTS;
async function screenshot(name) {
  if (!artifacts) return;
  await mkdir(artifacts, { recursive: true });
  await page.screenshot({ path: `${artifacts}/${name}.png`, fullPage: true });
}
async function ready() {
  await page.waitForSelector('.login-method-tabs');
  await page.waitForFunction(() => document.title.includes('Asw智能开发一体化平台'));
  await page.waitForFunction(() =>
    [...document.querySelectorAll('.site-logo')].every(img => img.complete && img.naturalWidth)
  );
  await page.addStyleTag({ content: '#__vue-devtools-container__, #nprogress { display:none!important }' });
}
async function noOverflow() {
  await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth);
  assert(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    JSON.stringify(
      await page.evaluate(() => ({
        width: innerWidth,
        scroll: document.documentElement.scrollWidth,
        overflowing: [...document.querySelectorAll('body *')]
          .filter(e => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed')
          .slice(-12)
          .map(e => ({ tag: e.tagName, cls: e.className, width: e.getBoundingClientRect().width }))
      }))
    )
  );
  const box = await page.locator('.login-panel__form').boundingBox();
  const viewport = page.viewportSize();
  assert(box.x >= 0 && box.x + box.width <= viewport.width + 1);
}

try {
  await page.goto(`${base}/login`);
  await ready();
  const username = page.getByPlaceholder('请输入用户名', { exact: true });
  const password = page.getByPlaceholder('请输入密码', { exact: true });
  const checkbox = page.getByRole('checkbox', { name: '记住账号' });
  assert.equal(await checkbox.getAttribute('aria-checked'), 'false');
  await username.fill('remembered-user');
  await password.fill('NeverStoreThisPassword');
  await checkbox.click();
  assert.equal(await checkbox.getAttribute('aria-checked'), 'true');
  assert.equal(
    await checkbox.evaluate(el => getComputedStyle(el.querySelector('.n-checkbox-box')).backgroundColor),
    'rgb(106, 77, 252)'
  );
  await page.reload();
  await ready();
  assert.equal(await username.inputValue(), 'remembered-user');
  assert.equal(await password.inputValue(), '');
  assert.equal(await checkbox.getAttribute('aria-checked'), 'true');
  await checkbox.focus();
  await page.keyboard.press('Space');
  assert.equal(await checkbox.getAttribute('aria-checked'), 'false');
  await page.reload();
  await ready();
  assert.equal(await username.inputValue(), '');
  assert.equal(await checkbox.getAttribute('aria-checked'), 'false');
  await page.getByRole('button', { name: '登录', exact: true }).click();
  await page.locator('.n-form-item-feedback__line').filter({ hasText: '请输入用户名' }).waitFor();
  assert.equal(loginRequests.length, 0);
  await username.fill('invalid-test-account');
  await password.fill('NeverStoreThisPassword');
  const response = page.waitForResponse(res => res.url().endsWith('/auth/login'));
  await page.getByRole('button', { name: '登录', exact: true }).click();
  await response;
  assert.equal(loginRequests[0].authType, 'ACCOUNT');
  assert.equal(loginRequests[0].username, 'invalid-test-account');
  assert.notEqual(loginRequests[0].password, 'NeverStoreThisPassword');
  await page.waitForFunction(() => !document.querySelector('.n-button--loading'));
  await password.fill('');
  await username.fill('');
  await page.getByRole('tab', { name: '验证码登录', exact: true }).click();
  await page.getByPlaceholder('请输入手机号').waitFor();
  await page.getByRole('tab', { name: '邮箱登录', exact: true }).click();
  await page.getByPlaceholder('请输入邮箱').waitFor();
  await page.getByRole('tab', { name: '密码登录', exact: true }).click();
  await username.waitFor();
  await noOverflow();
  await page.evaluate(() => window.$message?.destroyAll());
  await screenshot('asw-login-desktop');
  await page.evaluate(async () => {
    const { useThemeStore } = await import('/src/store/modules/theme/index.ts');
    useThemeStore().setThemeScheme('light');
  });
  await page.getByRole('button', { name: '主题模式', exact: true }).click();
  await page.waitForSelector('.login-page.dark');
  await screenshot('asw-login-dark');
  await page.getByRole('button', { name: '切换语言', exact: true }).click();
  await page.getByText('English', { exact: true }).click();
  await page.getByRole('checkbox', { name: 'Remember account' }).waitFor();
  assert((await page.title()).includes(site.SITE_TITLE));
  for (const viewport of [
    { width: 375, height: 812 },
    { width: 812, height: 375 },
    { width: 768, height: 1024 }
  ]) {
    await page.setViewportSize(viewport);
    await noOverflow();
  }
  await page.evaluate(async () => {
    const { useAppStore } = await import('/src/store/modules/app/index.ts');
    const { useThemeStore } = await import('/src/store/modules/theme/index.ts');
    useAppStore().changeLocale('zh-CN');
    useThemeStore().setThemeScheme('light');
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await screenshot('asw-login-mobile');
  assert.equal(await page.locator('.login-header').count(), 1);
  const stored = await page.evaluate(() => JSON.stringify(localStorage));
  assert(!stored.includes('NeverStoreThisPassword'));
  assert.deepEqual(errors, []);
  console.log(
    'PASS: checkbox click/Space/persistence/clear, no stored password, form validation, encrypted request, three login tabs, theme/language and responsive layouts'
  );
} finally {
  await browser.close();
}
