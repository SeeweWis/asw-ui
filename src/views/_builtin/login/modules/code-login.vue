<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useFormRules, useNaiveForm } from '@/hooks/common/form';
import { useCaptcha } from '@/hooks/business/captcha';
import { useAuthStore } from '@/store/modules/auth';
import { $t } from '@/locales';

defineOptions({
  name: 'CodeLogin'
});

const { formRef, validate } = useNaiveForm();
const { label, isCounting, loading, getCaptcha } = useCaptcha();
const authStore = useAuthStore();

interface FormModel {
  phone: string;
  code: string;
}

const model: FormModel = reactive({
  phone: '',
  code: ''
});

const rules = computed<Record<keyof FormModel, App.Global.FormRule[]>>(() => {
  const { formRules } = useFormRules();

  return {
    phone: formRules.phone,
    code: formRules.code
  };
});

async function handleSubmit() {
  try {
    await validate();
  } catch {
    return;
  }
  try {
    await authStore.login({
      clientId: import.meta.env.VITE_APP_CLIENT_ID || '',
      authType: 'PHONE',
      phone: model.phone,
      captcha: model.code
    });
  } catch {
    // request errors are handled by the shared request layer
  }
}
</script>

<template>
  <div>
    <h2 class="login-form-heading">
      {{ $t('page.login.codeLogin.title') }}
    </h2>
    <p class="login-form-description">{{ $t('page.login.common.phoneCodeHint') }}</p>
    <NForm ref="formRef" :model="model" :rules="rules" size="large" label-placement="top" @keyup.enter="handleSubmit">
      <NFormItem path="phone" :label="$t('page.login.common.phone')">
        <NInput
          v-model:value="model.phone"
          autocomplete="tel"
          :input-props="{ inputmode: 'tel' }"
          :placeholder="$t('page.login.common.phonePlaceholder')"
        />
      </NFormItem>
      <NFormItem path="code" :label="$t('page.login.common.code')">
        <div class="w-full flex-y-center gap-16px">
          <NInput
            v-model:value="model.code"
            autocomplete="one-time-code"
            :input-props="{ inputmode: 'numeric' }"
            :placeholder="$t('page.login.common.codePlaceholder')"
          />
          <NButton size="large" :disabled="isCounting" :loading="loading" @click="getCaptcha(model.phone)">
            {{ label }}
          </NButton>
        </div>
      </NFormItem>
      <NSpace vertical :size="20" class="w-full">
        <NButton type="primary" size="large" block @click="handleSubmit">
          {{ $t('page.login.codeLogin.title') }}
        </NButton>
      </NSpace>
    </NForm>
  </div>
</template>

<style scoped>
:deep(.n-base-selection),
:deep(.n-input) {
  --n-height: 42px !important;
  --n-font-size: 16px !important;
  --n-border-radius: 8px !important;
}

:deep(.n-base-selection-label) {
  padding: 0 6px !important;
}

:deep(.n-button) {
  --n-height: 42px !important;
  --n-font-size: 18px !important;
  --n-border-radius: 8px !important;
}
</style>
