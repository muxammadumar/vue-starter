<template>
  <div class="h-full flex flex-col gap-4 overflow-hidden">
    <div class="bg-white rounded-2xl px-4 py-5">
      <router-link
        :to="{ name: 'AppealsList' }"
        class="flex items-center gap-4 text-xl"
      >
        <Icon name="local-back-arrow" />
        {{ $t("appeal.back") }}
      </router-link>
    </div>
    <div class="flex-1 flex gap-4 overflow-hidden">
      <div class="w-2/3 bg-white rounded-2xl !p-4 overflow-auto">
        <h3 class="text-xl mb-5">{{ $t("appeal.ticket") }} #1234</h3>
        <el-tabs v-model="activeTab">
          <el-tab-pane name="information">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeal.tabs.information") }}</span>
              </span>
            </template>
            <Information />
          </el-tab-pane>
          <el-tab-pane name="appealHistory">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeal.tabs.appealHistory") }}</span>
              </span> </template
            >Config</el-tab-pane
          >
          <el-tab-pane name="medCard">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeal.tabs.medCard") }}</span>
              </span>
            </template>
          </el-tab-pane>
          <el-tab-pane name="activities">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeal.tabs.activities") }}</span>
              </span>
            </template>
          </el-tab-pane>
        </el-tabs>
      </div>
      <Chat class="max-w-1/3" />
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from "@/components/ui/Icon.vue";
import Chat from "@/components/ui/Appeal/Chat.vue";

import { ref } from "vue";

const activeTab = ref("information");
</script>
