<template>
  <div class="flex h-full gap-4 items-stretch">
    <div class="w-2/3 h-full flex flex-col gap-4">
      <div class="rounded-2xl bg-white p-4">
        <div class="flex items-center gap-3 mb-4">
          <Icon name="local-avatar" size="56" />
          <div>
            <h4 class="text-[#606266] text-base mb-1">Комила Алиева</h4>
            <p class="text-[#A8ABB2] text-xs">
              Женщина, 36 лет, Наманганская область
            </p>
          </div>
        </div>
        <el-tabs class="full-tab" v-model="activeTab">
          <el-tab-pane name="conclusion">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("operator.consultation.tabs.conclusion") }}</span>
              </span>
            </template>
            <!-- <Information class="overflow-auto h-full" /> -->
          </el-tab-pane>
          <el-tab-pane name="history">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("operator.consultation.tabs.history") }}</span>
              </span>
            </template>
            <!-- <History class="overflow-auto h-full" /> -->
          </el-tab-pane>
          <el-tab-pane name="symptomHistory">
            <template #label>
              <span class="custom-tabs-label">
                <span>{{ $t("operator.consultation.tabs.symptomHistory") }}</span>
              </span>
            </template>
            <!-- <MedCard class="overflow-auto h-full" /> -->
          </el-tab-pane>
        </el-tabs>
      </div>
      <div class="rounded-2xl bg-white p-4 grow overflow-auto">
        <Conclusion v-if="activeTab === 'conclusion'" />
      </div>
    </div>
    <div class="h-full w-1/3 bg-white rounded-2xl">
      <Chat>
        <template #header>
          <div class="border-b border-[#EBEBEB] pb-3 mb-2 flex items-center">
            <div class="mr-auto">
              <h3 class="text-[#171717] text-base font-medium mb-1">Чат</h3>
              <p class="text-[#5C5C5C] text-sm">Онлайн</p>
            </div>
            <el-button @click="muted = !muted" class="square">
              <Icon name="local-pause" class="mr-2" />
              <el-switch
                class="pointer-events-none"
                v-model="muted"
                size="small"
              />
            </el-button>
            <el-button class="square">
              <Icon name="local-video-call" />
            </el-button>
            <el-button class="square">
              <Icon name="local-voice-call" />
            </el-button>
          </div>
        </template>
      </Chat>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Chat from "@/components/ui/Chat/index.vue";
import Conclusion from "./Conclusion.vue";

const activeTab = ref("conclusion");
const muted = ref(false);
</script>
