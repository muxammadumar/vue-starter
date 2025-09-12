<template>
  <el-container>
    <el-header>
      <header class="flex items-center justify-between py-10 px-[120px]">
        <router-link to="/" name="home">
          <img src="/Logo.svg" alt="Logo" />
        </router-link>
        <el-form-item class="w-[150px] !mb-0">
          <el-select v-model="lang">
            <template #prefix> <img :src="langFlag" class="w-5" /> </template>
            <el-option label="English" value="en">
              <div class="flex"><img src="@/assets/flag-en.svg" class="mr-2 w-5" /> English</div>
            </el-option>
            <el-option label="Русский" value="ru">
              <div class="flex"><img src="@/assets/flag-ru.svg" class="mr-2 w-5" /> Русский</div>
            </el-option>
            <el-option label="O'zbekcha" value="uz">
              <div class="flex">
                <img src="@/assets/flag-uz.svg" class="mr-2 w-5" /> O'zbekcha
              </div>
            </el-option>
          </el-select>
        </el-form-item>
      </header>
    </el-header>
    <el-main class="!flex items-center justify-center">
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup lang="ts">
import flagRu from "@/assets/flag-ru.svg";
import flagEn from "@/assets/flag-en.svg";
import flagUz from "@/assets/flag-uz.svg";
import { ref, computed } from "vue";
import type { Language } from "@/types/common";

const lang = ref<Language>("uz");

const langFlag = computed(() => {
  switch (lang.value) {
    case "en":
      return flagEn;
    case "ru":
      return flagRu;
    case "uz":
      return flagUz;
  }
});
</script>
