<template>
  <div class="h-full flex flex-col gap-4 overflow-hidden">
    <div class="bg-white rounded-2xl px-4 py-5">
      <router-link
        :to="{ name: 'AppealsList' }"
        class="flex items-center gap-4 text-xl"
      >
        <Icon name="local-back-arrow" />
        {{ $t("appeals.single.back") }}
      </router-link>
    </div>
    <div class="flex-1 flex gap-4 overflow-hidden">
      <div
        class="flex flex-col w-2/3 bg-white rounded-2xl !p-4 overflow-hidden"
      >
        <h3 class="text-xl mb-5">{{ $t("appeals.single.ticket") }} #1234</h3>
        <el-tabs class="grow overflow-hidden" v-model="activeTab">
          <el-tab-pane class="overflow-hidden h-full" name="information">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeals.single.tabs.information") }}</span>
              </span>
            </template>
            <Information class="overflow-auto h-full" />
          </el-tab-pane>
          <el-tab-pane class="overflow-hidden h-full" name="appealHistory">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeals.single.tabs.appealHistory") }}</span>
              </span>
            </template>
            <History class="overflow-auto h-full" />
          </el-tab-pane>
          <el-tab-pane class="overflow-hidden h-full" name="medCard">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeals.single.tabs.medCard") }}</span>
              </span>
            </template>
            <MedCard class="overflow-auto h-full" />
          </el-tab-pane>
          <el-tab-pane class="overflow-hidden h-full" name="activities">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("appeals.single.tabs.activities") }}</span>
              </span>
            </template>
            <Activities class="overflow-auto h-full" />
          </el-tab-pane>
        </el-tabs>
      </div>
      <Chat class="max-w-1/3" hideRating />
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from "@/components/ui/Icon.vue";

import Chat from "@/components/ui/Chat/index.vue";
import History from "@/components/ui/Appeal/History/index.vue";
import MedCard from "@/components/ui/Appeal/MedCard.vue";
import Activities from "@/components/ui/Appeal/Activities/index.vue";

import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const activeTab = ref((route.query.tab as string) || "information");

watch(activeTab, (newTab) => {
  router.replace({
    query: { ...route.query, tab: newTab },
  });
});

watch(
  () => route.query.tab,
  (newTab) => {
    if (newTab && newTab !== activeTab.value) {
      activeTab.value = newTab as string;
    }
  }
);
</script>
