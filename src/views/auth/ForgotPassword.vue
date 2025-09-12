<template>
  <div class="bg-white p-6 rounded-xl w-[480px]">
    <el-button class="square mb-3" :icon="ArrowLeft" />
    <div>
      <h2 class="heading-2 mb-3">{{ $t("forgotPassword.title") }}</h2>
      <p class="paragraph-1 mb-4">{{ $t("forgotPassword.description") }}</p>
      <el-alert
        :title="t('error.accountBlocked')"
        type="error"
        show-icon
        class="!mb-4"
        :closable="false"
      />
      <el-form :model="form" :rules="rules" :label-position="'top'">
        <el-form-item prop="email" :label="$t('form.email.label')">
          <el-input
            v-model="form.email"
            :placeholder="$t('form.email.placeholder')"
          />
        </el-form-item>
        <el-button type="primary" class="w-full">{{
          t("button.next")
        }}</el-button>
      </el-form>
    </div>
    <!-- <div>
      <el-alert
        :title="t('warning.linkExpired')"
        type="info"
        show-icon
        class="!mb-3"
        :closable="false"
      />
      <h2 class="heading-2 mb-3">{{ $t("linkVerification.title") }}</h2>
      <p class="paragraph-1 mb-4">{{ $t("linkVerification.description") }}</p>
      <a
        class="w-full block mb-4"
        href="https://mail.google.com/mail/"
        target="_blank"
      >
        <el-button class="w-full"
          ><img src="@/assets/icons/gmail.svg" class="mr-2" alt="gmail" />
          {{ $t("button.gmail") }}</el-button
        >
      </a>
      <a
        class="w-full block mb-5"
        href="https://outlook.live.com"
        target="_blank"
      >
        <el-button class="w-full"
          ><img src="@/assets/icons/outlook.svg" class="mr-2" alt="outlook" />
          {{ $t("button.outlook") }}</el-button
        >
      </a>
      <div class="text-center block">
        <el-link> {{ $t("link.resend") }} </el-link>
      </div>
    </div> -->
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { IForgotPasswordRequest } from "@/types";
import { ref } from "vue";
import { ArrowLeft } from "@element-plus/icons-vue";

const { t } = useI18n();

const form = ref<IForgotPasswordRequest>({
  email: "",
});

const rules = {
  email: [
    { required: true, message: t("form.email.required") },
    { type: "email", message: t("form.email.invalid") },
  ],
};
</script>
