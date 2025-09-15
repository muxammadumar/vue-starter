<template>
  <div class="flex flex-col h-screen">
    <div class="flex items-center gap-3 p-6">
      <img class="w-10" src="/logo-circle.svg" alt="Logo" />
      <div>
        <h6 class="heading-6">Akfa Medline</h6>
        <p class="paragraph-3">Back-end admin</p>
      </div>
    </div>
    <div class="grow w-full p-5">
      <el-menu default-active="2" class="h-full border-b border-[#EBEBEB] pb-4">
        <div class="grow">
          <el-menu-item
            v-for="item in menu"
            :key="item.index"
            :index="item.index"
          >
            <Icon :name="item.icon" size="20" class="mr-2" />
            <template #title
              ><p class="paragraph-2">{{ item.title }}</p></template
            >
          </el-menu-item>
        </div>
        <el-menu-item index="5">
          <Icon name="local-settings" size="20" class="mr-2" />
          <template #title
            ><p class="paragraph-2">{{ $t("menu.settings") }}</p></template
          >
        </el-menu-item>
      </el-menu>
    </div>
    <div class="p-6 flex items-center gap-3">
      <img class="w-10 h-10" src="@/assets/images/profile.png" />
      <div class="grow">
        <div class="flex">
          <h6 class="heading-6">Пользователь</h6>
          <Icon name="local-verified" size="20" class="ml-0.5" />
        </div>
        <p class="paragraph-3">Администратор</p>
      </div>
      <Icon name="el-ArrowRight" size="24" class="max-w-5" />
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from "@/components/ui/Icon.vue";
import { useI18n } from "vue-i18n";
import { ref } from "vue";

const { t } = useI18n();

const menu = ref([
  {
    index: "1",
    title: t("menu.dashboard"),
    icon: "local-grid",
  },
  {
    index: "2",
    title: t("menu.reviews"),
    icon: "local-chat",
  },
  {
    index: "3",
    title: t("menu.onlineConsultations"),
    icon: "local-video-ai",
  },
  {
    index: "4",
    title: t("menu.medicalContent"),
    icon: "local-folders",
  },
]);
</script>
