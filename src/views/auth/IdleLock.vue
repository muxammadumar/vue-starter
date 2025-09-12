<template>
  <div class="bg-white p-6 rounded-xl w-[480px]">
    <h2 class="heading-2 mb-2 text-center">{{ $t("idleLock.title") }}</h2>
    <p class="paragraph-1 mb-4 text-center">{{ $t("idleLock.description") }}</p>
    <!-- <el-alert
      :title="t('error.accountBlocked')"
      type="error"
      show-icon
      class="!mb-4"
      :closable="false"
    /> -->
    <el-form :model="form" :rules="rules" :label-position="'top'">
      <el-form-item prop="email" :label="$t('form.email.label')">
        <el-input
          v-model="form.email"
          :placeholder="$t('form.email.placeholder')"
        />
      </el-form-item>
      <el-form-item
        prop="password"
        :label="$t('form.password.label')"
        class="mb-4"
      >
        <el-input
          v-model="form.password"
          :placeholder="$t('form.password.placeholder')"
          type="password"
          :show-password="true"
        />
      </el-form-item>

      <el-button type="primary" class="w-full mb-4">{{
        t("button.unblock")
      }}</el-button>
      <router-link
        :to="{ name: 'forgotPasswordView' }"
        class="w-full block text-center"
      >
        <el-link>{{ $t("link.forgotPassword") }}</el-link>
      </router-link>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { ILoginPayload } from "@/types";
import { ref } from "vue";

const { t } = useI18n();

const form = ref<ILoginPayload>({
  email: "",
  password: "",
});

const rules = {
  email: [
    { required: true, message: t("form.email.required") },
    { type: "email", message: t("form.email.invalid") },
  ],
  password: [{ required: true, message: t("form.password.required") }],
};
</script>
