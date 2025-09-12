<template>
  <el-select v-model="locale" @change="setLocale">
    <template #prefix> <img :src="langFlag" class="w-5" /> </template>
    <el-option label="English" value="en">
      <div class="flex">
        <img :src="flagEn" class="mr-2 w-5" /> English
      </div>
    </el-option>
    <el-option label="Русский" value="ru">
      <div class="flex">
        <img :src="flagRu" class="mr-2 w-5" /> Русский
      </div>
    </el-option>
    <el-option label="O'zbekcha" value="uz">
      <div class="flex">
        <img :src="flagUz" class="mr-2 w-5" /> O'zbekcha
      </div>
    </el-option>
  </el-select>
</template>

<script setup lang="ts">
import flagRu from "@/assets/icons/flag-ru.svg";
import flagEn from "@/assets/icons/flag-en.svg";
import flagUz from "@/assets/icons/flag-uz.svg";
import { computed } from "vue";
import { useLocale } from "@/composables/useLocale";

const { locale, setLocale } = useLocale();

const langFlag = computed(() => {
  switch (locale.value) {
    case "en":
      return flagEn;
    case "ru":
      return flagRu;
    case "uz":
      return flagUz;
  }
});
</script>
