<template>
  <el-config-provider size="large" :locale="epLocales[locale] || en">
    <router-view />
  </el-config-provider>
</template>

<script setup lang="ts">
import { ElConfigProvider } from "element-plus";
import en from "element-plus/es/locale/lang/en";
import ru from "element-plus/es/locale/lang/ru";

import { useLocale } from "@/composables/useLocale";
import { useIdle } from "@/composables/useIdle";
import { watch } from "vue";

const { locale } = useLocale();

const epLocales: Record<string, any> = {
  en,
  ru,
};

const { isIdle } = useIdle(30 * 60 * 1000);

watch(isIdle, (idle) => {
  if (idle) {
    console.log("idle");
    // do something
  }
});
</script>
