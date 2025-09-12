<template>
  <div class="bg-white p-6 rounded-xl w-[480px]">
    <h2 class="heading-2 mb-4 text-center">{{ t("changePassword.title") }}</h2>
    <!-- <el-alert
      :title="t('error.accountBlocked')"
      type="error"
      show-icon
      class="!mb-4"
      :closable="false"
    /> -->
    <!-- <el-form ref="formRef" :model="form" :rules="rules" :label-position="'top'"> -->
    <el-form ref="formRef" :model="form" :label-position="'top'">
      <el-form-item
        prop="password"
        :label="t('form.password.label')"
        class="mb-4"
      >
        <el-input
          v-model="form.password"
          :placeholder="t('form.password.placeholder')"
          type="password"
          :show-password="true"
        />
      </el-form-item>
      <el-form-item
        prop="password_confirmation"
        :label="t('form.password.confirmationLabel')"
        class="mb-4"
      >
        <el-input
          v-model="form.password_confirmation"
          :placeholder="t('form.password.placeholder')"
          type="password"
          :show-password="true"
        />
      </el-form-item>
      <ul class="el-bullet_list mb-4">
        <li
          class="text-sm mb-1 flex items-center"
          :class="getValidationClass('minLength')"
        >
          <span class="mr-2 w-2">
            {{ passwordValidation.minLength ? "✓" : form.password ? "✕" : "•" }}
          </span>
          {{ t("form.password.minLen") }}
        </li>

        <li
          class="text-sm mb-1 flex items-center"
          :class="getValidationClass('hasCase')"
        >
          <span class="mr-2 w-2">
            {{ passwordValidation.hasCase ? "✓" : form.password ? "✕" : "•" }}
          </span>
          {{ t("form.password.characters") }}
        </li>

        <li
          class="text-sm mb-1 flex items-center"
          :class="getValidationClass('hasDigitOrSymbol')"
        >
          <span class="mr-2 w-2">
            {{
              passwordValidation.hasDigitOrSymbol
                ? "✓"
                : form.password
                ? "✕"
                : "•"
            }}
          </span>
          {{ t("form.password.digit") }}
        </li>

        <li
          class="text-sm mb-1 flex items-center"
          :class="getValidationClass('passwordsMatch')"
        >
          <span class="mr-2 w-2">
            {{
              passwordValidation.passwordsMatch
                ? "✓"
                : form.password && form.password_confirmation
                ? "✕"
                : "•"
            }}
          </span>
          {{ t("form.password.match") }}
        </li>
      </ul>

      <el-button
        type="primary"
        class="w-full mb-4"
        @click="handleSubmit"
        :disabled="!isFormValid"
      >
        {{ t("button.next") }}
      </el-button>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { IChangePasswordRequest } from "@/types";
import { ref, computed } from "vue";
import type { FormInstance } from "element-plus";

const { t } = useI18n();

const formRef = ref<FormInstance>();

const form = ref<IChangePasswordRequest>({
  password: "",
  password_confirmation: "",
});

// Custom validator functions
const validatePassword = (rule: any, value: string, callback: any) => {
  if (!value) {
    return callback(new Error(t("form.password.required")));
  }

  // Check minimum length
  if (value.length < 8) {
    return callback(new Error(t("form.password.minLen")));
  }

  // Check for both uppercase and lowercase letters
  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  if (!hasUpperCase || !hasLowerCase) {
    return callback(new Error(t("form.password.characters")));
  }

  // Check for digit or symbol
  const hasDigitOrSymbol = /[\d\W]/.test(value);
  if (!hasDigitOrSymbol) {
    return callback(new Error(t("form.password.digit")));
  }

  callback();
};

const validatePasswordConfirmation = (
  rule: any,
  value: string,
  callback: any
) => {
  if (!value) {
    return callback(new Error(t("form.password.required")));
  }

  if (value !== form.value.password) {
    return callback(new Error(t("form.password.match")));
  }

  callback();
};

const rules = {
  password: [{ required: true, validator: validatePassword, trigger: "blur" }],
  password_confirmation: [
    {
      required: true,
      validator: validatePasswordConfirmation,
      trigger: "blur",
    },
  ],
};

// Visual validation indicators
const passwordValidation = computed(() => ({
  minLength: form.value.password.length >= 8,
  hasCase:
    /[A-Z]/.test(form.value.password) && /[a-z]/.test(form.value.password),
  hasDigitOrSymbol: /[\d\W]/.test(form.value.password),
  passwordsMatch:
    form.value.password === form.value.password_confirmation &&
    form.value.password !== "" &&
    form.value.password_confirmation !== "",
}));

// Function to get validation class based on rule state
const getValidationClass = (rule: keyof typeof passwordValidation.value) => {
  const isValid = passwordValidation.value[rule];

  if (rule === "passwordsMatch") {
    // For password match, need both fields to have content
    if (form.value.password !== "" && form.value.password_confirmation !== "") {
      return isValid ? "text-green-600" : "text-red-600";
    }
    return "text-gray-500";
  } else {
    // For other rules, only need password field to have content
    if (form.value.password !== "") {
      return isValid ? "text-green-600" : "text-red-600";
    }
    return "text-gray-500";
  }
};

// Check if form is valid
const isFormValid = computed(() => {
  return (
    passwordValidation.value.minLength &&
    passwordValidation.value.hasCase &&
    passwordValidation.value.hasDigitOrSymbol &&
    passwordValidation.value.passwordsMatch
  );
});

const handleSubmit = async () => {
  if (!formRef.value) return;

  try {
    await formRef.value.validate();
    // Form is valid, handle submission
    console.log("Form submitted:", form.value);
    // Add your submission logic here
  } catch (error) {
    console.log("Validation failed:", error);
  }
};
</script>
