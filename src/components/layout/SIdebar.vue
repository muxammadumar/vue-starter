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
      <el-menu
        :default-active="activeName"
        class="h-full border-b border-[#EBEBEB] pb-4"
      >
        <div class="grow">
          <router-link
            v-for="item in menu.slice(0, menu.length - 1)"
            :key="item.name"
            :to="{ name: item.name }"
          >
            <el-menu-item :index="item.name">
              <Icon :name="item.icon" size="20" class="mr-2" />
              <template #title
                ><p class="paragraph-2">{{ item.title }}</p></template
              >
            </el-menu-item>
          </router-link>
        </div>
        <router-link :to="{ name: menu[menu.length - 1].name }">
          <el-menu-item :index="menu[menu.length - 1].name">
            <Icon :name="menu[menu.length - 1].icon" size="20" class="mr-2" />
            <template #title
              ><p class="paragraph-2">
                {{ menu[menu.length - 1].title }}
              </p></template
            >
          </el-menu-item>
        </router-link>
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
import { computed } from "vue";
import { useRoute } from "vue-router";

const { t } = useI18n();

const route = useRoute();
const activeName = computed(() => route.meta.activeMenu);

const menu = computed(() => [
  {
    title: t("menu.dashboard"),
    icon: "local-grid",
    name: "Dashboard",
  },
  {
    title: t("menu.reviews"),
    icon: "local-chat",
    name: "AppealsList",
  },
  {
    title: t("menu.onlineConsultations"),
    icon: "local-video-ai",
    name: "ConsultationList",
  },
  {
    title: t("menu.medicalContent"),
    icon: "local-folders",
    name: "MedicalContentList",
  },
  {
    title: t("menu.settings"),
    icon: "local-settings",
    name: "Settings",
  },
]);
</script>
