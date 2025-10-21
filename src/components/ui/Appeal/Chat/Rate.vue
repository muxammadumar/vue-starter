<template>
  <div class="rounded-2xl bg-[#FAFAFA] px-3 py-6 text-center">
    <h3 class="text-xl font-medium">Работа оценена</h3>
    <p class="text-base text-[#999999] mb-3">Пользователь оценил вашу работу</p>
    <div>
      <el-rate v-model="value" disabled />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const value = ref(3);
</script>
