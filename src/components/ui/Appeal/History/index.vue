<template>
  <div>
    <div class="space-y-3">
      <div
        @click="() => (modalVisible = true)"
        v-for="item in history"
        class="p-3 rounded-xl bg-[#FAFAFA] cursor-pointer"
      >
        <div class="flex items-center justify-between mb-3">
          <p>
            {{ $t("appeals.single.ticket") + " #" + item.number }}
          </p>
          <div
            class="opacity-50 flex items-center gap-1 bg-white rounded-lg px-1.5 py-0.5"
          >
            <Icon name="local-flag" size="12" :color="item.priorityColor" />
            <span class="text-xs leading-normal font-normal">
              {{ $t("appeals.single.priorities." + item.priority) }}
            </span>
          </div>
        </div>
        <p class="opacity-50 text-[#909399] text-sm mb-2">
          {{ item.lastMessage }}
        </p>
        <p class="opacity-50 text-[#909399] text-xs mb-3">
          {{ item.lastMessageDate }}
        </p>

        <div class="opacity-50 flex flex-wrap items-center gap-1 mb-3">
          <div
            v-for="(tag, idx) in item.tags.slice(0, 2)"
            :key="idx"
            class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal"
            :style="`background-color: ${tag.color}`"
          >
            {{ tag.label }}
          </div>

          <el-tooltip
            v-if="item.tags.length > 2"
            placement="top"
            effect="light"
          >
            <template #content>
              <div class="flex flex-col gap-1">
                <div
                  v-for="(tag, idx) in item.tags.slice(2)"
                  :key="idx"
                  class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal"
                  :style="`background-color: ${tag.color}`"
                >
                  {{ tag.label }}
                </div>
              </div>
            </template>
            <div
              class="text-[#303133] bg-[#F4F4F5] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal cursor-pointer"
            >
              +{{ item.tags.length - 2 }}
            </div>
          </el-tooltip>
        </div>

        <UserInfo
          class="opacity-50 text-sm"
          :src="item.client.avatar"
          :size="24"
          :name="item.client.name"
        />
      </div>
    </div>
    <Modal  @close="modalVisible = false" :open="modalVisible" />
  </div>
</template>

<script setup lang="ts">
import Modal from "./Modal.vue";
import UserInfo from "@/components/ui/UserInfo.vue";
import { ref } from "vue";

const modalVisible = ref(false);

const history = [
  {
    number: 1232,
    priority: "urgent",
    priorityColor: "#E93544",
    lastMessage: "Добрый день, у меня проблемы с входом с приложение",
    lastMessageDate: "1 неделя назад",
    tags: [
      {
        label: "Медицинские",
        value: "medical",
        color: "#FDE2E2",
      },
      {
        label: "Технические",
        value: "technical",
        color: "#FAECD8",
      },
      {
        label: "Маркетинговые",
        value: "marketing",
        color: "#E1F3D8",
      },
    ],
    client: {
      name: "Александр Малавеец",
      avatar: "",
    },
  },
  {
    number: 1233,
    priority: "urgent",
    priorityColor: "#E93544",
    lastMessage: "Добрый день, у меня проблемы с входом с приложение",
    lastMessageDate: "1 неделя назад",
    tags: [
      {
        label: "Медицинские",
        value: "medical",
        color: "#FDE2E2",
      },
      {
        label: "Технические",
        value: "technical",
        color: "#FAECD8",
      },
      {
        label: "Маркетинговые",
        value: "marketing",
        color: "#E1F3D8",
      },
    ],
    client: {
      name: "Александр Малавеец",
      avatar: "",
    },
  },
  {
    number: 1234,
    priority: "urgent",
    priorityColor: "#E93544",
    lastMessage: "Добрый день, у меня проблемы с входом с приложение",
    lastMessageDate: "1 неделя назад",
    tags: [
      {
        label: "Медицинские",
        value: "medical",
        color: "#FDE2E2",
      },
      {
        label: "Технические",
        value: "technical",
        color: "#FAECD8",
      },
      {
        label: "Маркетинговые",
        value: "marketing",
        color: "#E1F3D8",
      },
    ],
    client: {
      name: "Александр Малавеец",
      avatar: "",
    },
  },
  {
    number: 1235,
    priority: "urgent",
    priorityColor: "#E93544",
    lastMessage: "Добрый день, у меня проблемы с входом с приложение",
    lastMessageDate: "1 неделя назад",
    tags: [
      {
        label: "Медицинские",
        value: "medical",
        color: "#FDE2E2",
      },
      {
        label: "Технические",
        value: "technical",
        color: "#FAECD8",
      },
      {
        label: "Маркетинговые",
        value: "marketing",
        color: "#E1F3D8",
      },
    ],
    client: {
      name: "Александр Малавеец",
      avatar: "",
    },
  },
  {
    number: 1235,
    priority: "urgent",
    priorityColor: "#E93544",
    lastMessage: "Добрый день, у меня проблемы с входом с приложение",
    lastMessageDate: "1 неделя назад",
    tags: [
      {
        label: "Медицинские",
        value: "medical",
        color: "#FDE2E2",
      },
      {
        label: "Технические",
        value: "technical",
        color: "#FAECD8",
      },
      {
        label: "Маркетинговые",
        value: "marketing",
        color: "#E1F3D8",
      },
    ],
    client: {
      name: "Александр Малавеец",
      avatar: "",
    },
  },
];
</script>
