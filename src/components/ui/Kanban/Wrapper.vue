<template>
  <div class="w-full flex flex-col select-none">
    <div class="flex items-start gap-3.5">
      <Column
        v-for="column in columns"
        :key="column.title"
        :title="column.title"
        :class-name="column.className"
        v-model:items="column.items"
      />
    </div>
    <el-empty
      :description="t('appeals.empty')"
      :image-size="200"
      class="h-full"
      v-if="columns.every((column) => column.items.length === 0)"
    ></el-empty>
  </div>
</template>

<script setup lang="ts">
import type { IAppeal } from "@/types";
import { useI18n } from "vue-i18n";
import { ref } from "vue";
import Column from "./Column.vue";

const { t } = useI18n();

const columns = ref<{ title: string; items: IAppeal[]; className: string }[]>([
  {
    title: t("appeals.list.new"),
    items: [
      {
        id: 2,
        number: 2,
        last_message: "Last message",
        status: "new",
        tags: [],
        priority: "high",
        assigned_to: null,
        unread_messages: 0,
        created_at: "2025-09-18T14:43:32.000Z",
        updated_at: "2025-09-18T14:43:32.000Z",
      },
    ],
    className: "new",
  },
  {
    title: t("appeals.list.inProgress"),
    items: [
      {
        id: 1,
        number: 1,
        last_message: "Last message",
        status: "in_progress",
        tags: [],
        priority: "high",
        assigned_to: null,
        unread_messages: 1,
        created_at: "2025-09-18T14:43:32.000Z",
        updated_at: "2025-09-18T14:43:32.000Z",
      },
    ],
    className: "in-progress",
  },

  {
    title: t("appeals.list.closed"),
    items: [
      {
        id: 3,
        number: 3,
        last_message: "Last message",
        status: "closed",
        tags: [],
        priority: "high",
        assigned_to: null,
        unread_messages: 0,
        created_at: "2025-09-18T14:43:32.000Z",
        updated_at: "2025-09-18T14:43:32.000Z",
      },
    ],
    className: "closed",
  },
]);
</script>
