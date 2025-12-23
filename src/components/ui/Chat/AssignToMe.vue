<template>
  <div class="rounded-xl border border-[#EBEBEB]">
    <div class="p-5 border-b border-[#EBEBEB]">
      <h1 class="text-[#171717] text-xl mb-1">Обработать данное обращение?</h1>
      <p class="text-[#5C5C5C] text-sm">
        Insert popover description here. It would look much better as three
        lines of text.
      </p>
    </div>
    <div class="px-5 py-4">
      <el-button type="primary" class="w-full" @click="assignToMe">
        {{ $t("common.button.assignToMe") }}
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ElMessageBox } from "element-plus";
import "element-plus/es/components/message-box/style/css";

const assignToMe = () => {
  ElMessageBox.confirm(
    "Вы точно хотите назначить на себя данное обращение?",
    "Принять обращение?",
    {
      confirmButtonText: "Да",
      cancelButtonText: "Нет",
      showClose: false,
    }
  )
    .then(() => {
      console.log("Confirmed");
    })
    .catch(() => {
      console.log("Cancelled");
    });
};
</script>
