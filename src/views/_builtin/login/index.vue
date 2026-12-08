<script setup lang="ts">
import { computed } from 'vue';
import type { Component } from 'vue';
import { NConfigProvider } from 'naive-ui';
import IconCodeXml from '~icons/lucide/code-xml';
import IconPanelsTopLeft from '~icons/lucide/panels-top-left';
import IconLayers from '~icons/lucide/layers';
import IconDatabase from '~icons/lucide/database';
import IconFileCode from '~icons/lucide/file-code-2';
import IconLayersTwo from '~icons/lucide/layers-2';
import IconArrowUpRight from '~icons/lucide/arrow-up-right';
import IconLanguages from '~icons/lucide/languages';
import IconMoon from '~icons/lucide/moon';
import IconSun from '~icons/lucide/sun';
import { loginModuleRecord } from '@/constants/app';
import { useAppStore } from '@/store/modules/app';
import { useThemeStore } from '@/store/modules/theme';
import { useRouterPush } from '@/hooks/common/router';
import PwdLogin from './modules/pwd-login.vue';
import CodeLogin from './modules/code-login.vue';
import EmailLogin from './modules/email-login.vue';
import Register from './modules/register.vue';
import ResetPwd from './modules/reset-pwd.vue';
import BindWechat from './modules/bind-wechat.vue';

interface Props {
  /** The login module */
  module?: UnionKey.LoginModule;
}

const props = defineProps<Props>();
const appStore = useAppStore();
const themeStore = useThemeStore();
const { toggleLoginModule } = useRouterPush();

const loginTheme = {
  common: {
    primaryColor: '#6a4dfc',
    primaryColorHover: '#8067ff',
    primaryColorPressed: '#5739df',
    primaryColorSuppl: '#6a4dfc',
    borderRadius: '10px'
  }
};
const english = computed(() => appStore.locale === 'en-US');
const themeIcon = computed(() => (themeStore.darkMode ? IconMoon : IconSun));

function changeLanguage(key: string) {
  appStore.changeLocale(key as App.I18n.LangType);
}

const LOGIN_METHODS = ['pwd-login', 'code-login', 'email-login'] as const;
type LoginMethod = (typeof LOGIN_METHODS)[number];

interface LoginModule {
  label: App.I18n.I18nKey;
  component: Component;
}

const moduleMap: Record<UnionKey.LoginModule, LoginModule> = {
  'pwd-login': { label: loginModuleRecord['pwd-login'], component: PwdLogin },
  'code-login': { label: loginModuleRecord['code-login'], component: CodeLogin },
  'email-login': { label: loginModuleRecord['email-login'], component: EmailLogin },
  register: { label: loginModuleRecord.register, component: Register },
  'reset-pwd': { label: loginModuleRecord['reset-pwd'], component: ResetPwd },
  'bind-wechat': { label: loginModuleRecord['bind-wechat'], component: BindWechat }
};

const activeModule = computed(() => moduleMap[props.module || 'pwd-login']);
const activeLoginMethod = computed<LoginMethod>(() => {
  const module = props.module as LoginMethod;
  return LOGIN_METHODS.includes(module) ? module : 'pwd-login';
});
const showLoginMethods = computed(() => !props.module || LOGIN_METHODS.includes(props.module as LoginMethod));

function handleLoginMethodChange(value: string) {
  if (LOGIN_METHODS.includes(value as LoginMethod)) {
    toggleLoginModule(value as LoginMethod);
  }
}
</script>

<template>
  <NConfigProvider :theme-overrides="loginTheme" class="login-provider">
    <div class="login-page" :class="{ dark: themeStore.darkMode }">
      <header class="login-header">
        <a href="/" class="login-brand" :aria-label="appStore.siteTitle">
          <span class="brand-mark"><SystemLogo /></span>
          <span class="brand-name">{{ appStore.siteTitle }}</span>
        </a>
        <div class="login-tools">
          <button
            type="button"
            class="tool-button"
            :aria-label="$t('icon.themeSchema')"
            :title="$t('icon.themeSchema')"
            @click="themeStore.toggleThemeScheme"
          >
            <component :is="themeIcon" aria-hidden="true" />
          </button>
          <NDropdown
            v-if="themeStore.header.multilingual.visible"
            :value="appStore.locale"
            :options="appStore.localeOptions"
            trigger="click"
            @select="changeLanguage"
          >
            <button type="button" class="tool-button" :aria-label="$t('icon.lang')" :title="$t('icon.lang')">
              <IconLanguages aria-hidden="true" />
            </button>
          </NDropdown>
        </div>
      </header>

      <main class="login-main">
        <section class="login-story" :aria-label="appStore.siteDescription">
          <div class="story-content">
            <div class="story-eyebrow">
              <span></span>
              BUILD WITH ASW
            </div>
            <h1 v-if="english">
              From your idea.
              <br />
              To your next
              <em>creation.</em>
            </h1>
            <h1 v-else>
              让想法，
              <br />
              更快成为
              <span class="story-accent">应用。</span>
            </h1>
            <p class="story-description">{{ appStore.siteDescription }}</p>
            <div class="stack-tags">
              <span>Vue 3</span>
              <i></i>
              <span>Spring Boot</span>
              <i></i>
              <span>TypeScript</span>
            </div>
          </div>

          <div class="workspace-art" aria-hidden="true">
            <div class="art-grid"></div>
            <div class="code-window">
              <div class="window-toolbar">
                <div class="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span>asw-workspace</span>
                <IconCodeXml />
              </div>
              <div class="workspace-body">
                <div class="workspace-sidebar">
                  <IconPanelsTopLeft />
                  <IconLayers />
                  <IconDatabase />
                </div>
                <div class="workspace-code">
                  <div class="code-tab">
                    <IconFileCode />
                    AswApplication
                    <span>×</span>
                  </div>
                  <div class="code-lines">
                    <div>
                      <b>01</b>
                      <span class="code-muted">// A place to build your ideas</span>
                    </div>
                    <div>
                      <b>02</b>
                      <span>
                        <i>const</i>
                        app =
                        <strong>createAsw</strong>
                        ({
                      </span>
                    </div>
                    <div>
                      <b>03</b>
                      <span>
                        &nbsp; name:
                        <q>Asw</q>
                        ,
                      </span>
                    </div>
                    <div>
                      <b>04</b>
                      <span>
                        &nbsp; frontend:
                        <q>Vue 3</q>
                        ,
                      </span>
                    </div>
                    <div>
                      <b>05</b>
                      <span>
                        &nbsp; backend:
                        <q>Spring Boot</q>
                      </span>
                    </div>
                    <div>
                      <b>06</b>
                      <span>});</span>
                    </div>
                    <div>
                      <b>07</b>
                      <span class="code-cursor"></span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="window-status">
                <span>
                  <i></i>
                  Ready to create
                </span>
                <span>UTF-8</span>
              </div>
            </div>
            <div class="art-logo"><SystemLogo /></div>
            <div class="stack-card">
              <span class="stack-card-icon"><IconLayersTwo /></span>
              <div>
                <strong>Full-stack. One workspace.</strong>
                <span>Connect ideas with possibilities.</span>
              </div>
            </div>
          </div>
          <div class="story-footnote">
            <span class="footnote-line"></span>
            LESS FRICTION. MORE CREATION.
          </div>
        </section>

        <section class="login-panel" :aria-label="$t(activeModule.label)">
          <div class="login-panel__form">
            <div class="form-eyebrow">YOUR WORKSPACE, REIMAGINED</div>
            <NTabs
              v-if="showLoginMethods"
              :value="activeLoginMethod"
              type="line"
              justify-content="space-between"
              animated
              class="login-method-tabs"
              role="tablist"
              :aria-label="english ? 'Sign-in method' : '登录方式'"
              @update:value="handleLoginMethodChange"
            >
              <NTab
                v-for="method in LOGIN_METHODS"
                :key="method"
                :name="method"
                role="tab"
                tabindex="0"
                :aria-selected="activeLoginMethod === method"
                @keydown.enter.prevent="handleLoginMethodChange(method)"
                @keydown.space.prevent="handleLoginMethodChange(method)"
              >
                {{ $t(moduleMap[method].label) }}
              </NTab>
            </NTabs>
            <Transition :name="themeStore.page.animateMode" mode="out-in" appear>
              <component :is="activeModule.component" />
            </Transition>
            <p class="form-note">
              <IconArrowUpRight aria-hidden="true" />
              {{ appStore.siteDescription }}
            </p>
          </div>
        </section>
      </main>

      <footer v-if="appStore.siteCopyright || appStore.siteBeian" class="login-footer">
        <span>{{ appStore.siteCopyright }}</span>
        <a v-if="appStore.siteBeian" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          {{ appStore.siteBeian }}
        </a>
      </footer>
    </div>
  </NConfigProvider>
</template>

<style scoped>
.login-provider {
  min-height: 100%;
}
.login-page {
  --login-accent: #6a4dfc;
  --login-accent-soft: #f0edff;
  --login-page-background: #fafbff;
  --login-surface: #fff;
  --login-text-primary: #232337;
  --login-text-secondary: #6a6b80;
  --login-border: #e4e5ef;
  --login-code-background: #eeecf8;
  --login-art-surface: #fff;
  --login-art-muted: #f8f8fd;
  --login-art-text: #66627d;
  --login-story-background: #f1effb;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  color: var(--login-text-primary);
  background: var(--login-page-background);
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif;
  color-scheme: light;
}
.login-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: min(1440px, 100%);
  margin: 0 auto;
  padding: 28px 48px;
}
.login-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}
.brand-mark {
  display: flex;
  font-size: 38px;
  flex-shrink: 0;
}
.brand-name {
  font-size: 18px;
  line-height: 1.5;
  font-weight: 650;
  letter-spacing: -0.4px;
}
.login-tools {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}
.tool-button {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--login-text-secondary);
  font-size: 20px;
  cursor: pointer;
  transition:
    background 0.18s,
    color 0.18s;
}
.tool-button:hover {
  background: var(--login-accent-soft);
  color: var(--login-accent);
}
.tool-button:focus-visible,
.login-brand:focus-visible {
  outline: 2px solid var(--login-accent);
  outline-offset: 4px;
}
.login-main {
  width: min(1280px, calc(100% - 96px));
  margin: auto;
  display: grid;
  grid-template-columns: 1.12fr 1fr;
  min-height: 680px;
  border: 1px solid var(--login-border);
  border-radius: 24px;
  overflow: hidden;
  background: var(--login-surface);
  box-shadow: 0 20px 80px -40px rgb(43 31 95 / 18%);
}
.login-story {
  position: relative;
  padding: 56px 54px 28px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: radial-gradient(ellipse at 85% 55%, #e4dffc 0, transparent 65%), var(--login-story-background);
}
.story-content {
  position: relative;
  z-index: 1;
}
.story-eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #67558f;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
}
.story-eyebrow > span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--login-accent);
}
.login-story h1 {
  margin: 22px 0 18px;
  font-size: clamp(32px, 3.2vw, 46px);
  line-height: 1.4;
  font-weight: 650;
  letter-spacing: -1.5px;
}
.story-accent,
.login-story em {
  color: var(--login-accent);
  font-style: normal;
}
.story-description {
  margin: 0;
  color: var(--login-text-secondary);
  font-size: 15px;
  letter-spacing: 1px;
}
.stack-tags {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 22px;
  font-size: 11px;
  color: #736a8c;
}
.stack-tags i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #b5adc9;
}
.workspace-art {
  position: relative;
  margin: 48px -14px 32px;
  padding: 0 6px 28px;
}
.art-grid {
  position: absolute;
  inset: -30px -60px;
  background-image:
    linear-gradient(#a49ac615 1px, transparent 1px), linear-gradient(90deg, #a49ac615 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse, black, transparent 70%);
}
.code-window {
  position: relative;
  background: var(--login-art-surface);
  border: 1px solid #c9bdeb66;
  border-radius: 12px;
  box-shadow: 0 20px 50px -20px #6750a530;
  transform: perspective(1000px) rotateY(-8deg) rotateX(3deg);
  overflow: hidden;
}
.window-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 38px;
  padding: 0 14px;
  border-bottom: 1px solid var(--login-border);
  color: var(--login-art-text);
  font:
    10px ui-monospace,
    monospace;
  background: var(--login-art-muted);
}
.window-dots {
  display: flex;
  gap: 5px;
}
.window-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d6d0e5;
}
.window-dots i:first-child {
  background: #b4a1e9;
}
.workspace-body {
  display: flex;
}
.workspace-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 18px 12px;
  border-right: 1px solid var(--login-border);
  color: #a6a0b7;
  font-size: 15px;
}
.workspace-code {
  flex: 1;
  min-width: 0;
}
.code-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  width: fit-content;
  color: var(--login-accent);
  background: var(--login-art-muted);
  font-size: 10px;
}
.code-tab > span {
  margin-left: 16px;
  color: #a29bad;
}
.code-lines {
  padding: 14px 12px 20px;
  font:
    11px/2.2 ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;
  color: var(--login-art-text);
}
.code-lines > div {
  display: flex;
  gap: 16px;
  white-space: nowrap;
}
.code-lines b {
  color: #b4adbf;
  font-weight: 400;
  font-size: 10px;
}
.code-lines i {
  font-style: normal;
  color: #9b65ab;
}
.code-lines strong {
  color: #6a4dfc;
  font-weight: 500;
}
.code-lines q {
  color: #398377;
}
.code-lines q::before,
.code-lines q::after {
  content: "'";
}
.code-muted {
  color: #9b94aa;
}
.code-cursor {
  margin: 5px 0;
  width: 2px;
  background: var(--login-accent);
}
.window-status {
  display: flex;
  justify-content: space-between;
  padding: 6px 12px;
  background: var(--login-art-muted);
  color: var(--login-art-text);
  font:
    9px ui-monospace,
    monospace;
}
.window-status > span:first-child {
  display: flex;
  align-items: center;
  gap: 5px;
}
.window-status i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #6b9e8d;
}
.art-logo {
  position: absolute;
  display: grid;
  place-items: center;
  width: 74px;
  height: 74px;
  border: 1px solid #ffffffaa;
  border-radius: 20px;
  background: var(--login-art-surface);
  box-shadow: 0 8px 32px #66529922;
  right: -14px;
  top: -24px;
  font-size: 53px;
  transform: rotate(9deg);
}
.stack-card {
  position: absolute;
  bottom: 6px;
  left: -10px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px 14px 14px;
  background: var(--login-art-surface);
  border: 1px solid var(--login-border);
  border-radius: 12px;
  box-shadow: 0 8px 30px #66529914;
}
.stack-card-icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  color: var(--login-accent);
  background: var(--login-accent-soft);
  border-radius: 9px;
  font-size: 18px;
}
.stack-card strong,
.stack-card div > span {
  display: block;
}
.stack-card strong {
  font-size: 11px;
  font-weight: 600;
  color: var(--login-text-primary);
}
.stack-card div > span {
  margin-top: 4px;
  font-size: 9px;
  color: var(--login-text-secondary);
}
.story-footnote {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  color: #807396;
  font-size: 9px;
  letter-spacing: 1.5px;
}
.footnote-line {
  width: 24px;
  height: 1px;
  background: #b8a7d0;
}
.login-panel {
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 56px;
}
.login-panel__form {
  width: 100%;
  max-width: 376px;
  margin: auto;
}
.form-eyebrow {
  color: var(--login-accent);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1.8px;
  margin-bottom: 20px;
}
.login-method-tabs {
  --n-tab-text-color-active: var(--login-accent) !important;
  --n-bar-color: var(--login-accent) !important;
  margin-bottom: 32px;
}
.login-method-tabs :deep(.n-tabs-tab) {
  min-height: 44px;
  font-size: 14px;
  color: var(--login-text-secondary);
}
.login-method-tabs :deep(.n-tabs-tab--active) {
  color: var(--login-accent);
}
.login-method-tabs :deep(.n-tabs-bar) {
  background: var(--login-accent);
}
.form-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 28px;
  color: var(--login-text-secondary);
  font-size: 12px;
}
.login-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 20px;
  padding: 28px 24px;
  text-align: center;
  font-size: 12px;
  line-height: 1.6;
  color: var(--login-text-secondary);
}
.login-footer a {
  color: inherit;
  text-decoration: none;
}
.login-footer a:hover {
  color: var(--login-accent);
}
.login-page :deep(.n-input) {
  --n-height: 46px !important;
  --n-font-size: 14px !important;
  --n-border-radius: 9px !important;
  --n-color: var(--login-surface);
  --n-color-focus: var(--login-surface);
  --n-text-color: var(--login-text-primary);
  --n-placeholder-color: var(--login-text-secondary);
  --n-border: 1px solid var(--login-border);
  --n-border-hover: 1px solid var(--login-accent);
  --n-border-focus: 1px solid var(--login-accent);
  --n-box-shadow-focus: 0 0 0 3px #6a4dfc18;
}
.login-page :deep(.n-button) {
  --n-height: 46px !important;
  --n-font-size: 14px !important;
  --n-border-radius: 9px !important;
}
.login-page :deep(.n-button--primary-type) {
  font-weight: 550;
  box-shadow: 0 4px 12px #6a4dfc20;
}
.login-page :deep(.n-checkbox) {
  --n-size: 16px !important;
  --n-font-size: 13px !important;
}
.login-page :deep(.n-form-item-label) {
  color: var(--login-text-primary);
  font-size: 13px;
}
.login-page :deep(.login-form-heading) {
  margin: 0 0 8px;
  font-size: 28px;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: -0.7px;
  color: var(--login-text-primary);
}
.login-page :deep(.login-form-description) {
  margin: 0 0 28px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--login-text-secondary);
}
.login-page.dark {
  --login-accent: #a18aff;
  --login-accent-soft: #30274b;
  --login-page-background: #13131c;
  --login-surface: #1c1c28;
  --login-text-primary: #eeeef6;
  --login-text-secondary: #a5a4b9;
  --login-border: #353443;
  --login-code-background: #302b43;
  --login-art-surface: #252333;
  --login-art-muted: #211e30;
  --login-art-text: #b3abc6;
  --login-story-background: #252136;
  background: var(--login-page-background);
  color-scheme: dark;
}
.login-page.dark .login-story {
  background: radial-gradient(ellipse at 90% 60%, #3d2d6144 0, transparent 65%), var(--login-story-background);
}
.login-page.dark .story-eyebrow,
.login-page.dark .stack-tags,
.login-page.dark .story-footnote {
  color: #b3a4d1;
}
@media (min-width: 1600px) {
  .login-main {
    min-height: 740px;
  }
  .login-story {
    padding-top: 64px;
  }
  .workspace-art {
    margin-top: 56px;
  }
}
@media (max-width: 1100px) {
  .login-header {
    padding: 24px 32px;
  }
  .login-main {
    width: calc(100% - 64px);
    grid-template-columns: 1fr 1fr;
    min-height: 620px;
  }
  .login-story {
    padding: 40px 32px 28px;
  }
  .login-panel {
    padding: 40px 32px;
  }
  .code-lines {
    font-size: 9px;
  }
  .workspace-art {
    margin-top: 42px;
  }
}
@media (max-width: 850px) {
  .login-main {
    display: block;
    width: min(480px, calc(100% - 48px));
    min-height: auto;
    border-radius: 20px;
    margin: auto;
  }
  .login-story {
    display: none;
  }
  .login-panel {
    padding: 40px;
  }
  .form-eyebrow {
    margin-bottom: 24px;
  }
  .login-footer {
    padding: 24px;
  }
}
@media (max-width: 480px) {
  .login-header {
    padding: 24px 20px;
    gap: 8px;
  }
  .brand-mark {
    font-size: 32px;
  }
  .login-brand {
    gap: 8px;
  }
  .brand-name {
    max-width: 170px;
    font-size: 14px;
    line-height: 1.5;
  }
  .login-tools {
    gap: 0;
  }
  .tool-button {
    width: 44px;
    height: 44px;
    font-size: 18px;
  }
  .login-main {
    width: calc(100% - 32px);
    margin: 20px auto auto;
  }
  .login-panel {
    padding: 32px 24px;
  }
  .login-method-tabs {
    margin-bottom: 28px;
  }
  .form-eyebrow {
    font-size: 9px;
    letter-spacing: 1.3px;
  }
  .login-page :deep(.login-form-heading) {
    font-size: 25px;
  }
  .login-footer {
    margin-top: 24px;
    padding: 24px 20px max(24px, env(safe-area-inset-bottom));
    font-size: 11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .login-page *,
  .login-page :deep(*) {
    animation: none !important;
    transition: none !important;
  }
}
</style>
