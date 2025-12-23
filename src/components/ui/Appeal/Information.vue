<template>
  <div class="space-y-3">
    <div class="bg-[#FAFAFA] rounded-xl p-4">
      <el-descriptions :column="1" label-width="220">
        <el-descriptions-item :label="$t('user.details.user')">
          <UserInfo :size="24" name="Александра Латыпова" />
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.birthDate')">
          19.04.1980 (45 {{ $t("common.date.year") }})
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.gender')">
          {{ $t("user.details.female") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.phoneNumber')">
          +998 99 234 23 23
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="bg-[#FAFAFA] rounded-xl p-4">
      <el-descriptions :column="1" label-width="220">
        <el-descriptions-item :label="$t('appeals.single.status')">
          <el-tag :class="['custom-tag', 'new']" size="default" round>
            Новый
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('appeals.single.agent')">
          <CustomSelect v-model="agent" :options="agents" showSearch>
            <template #option="{ option }">
              <UserInfo :src="option.avatar" :size="24" :name="option.name" />
            </template>
          </CustomSelect>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('appeals.single.priority')">
          <CustomSelect v-model="priority" :options="priorities">
            <template #option="{ option }">
              <div class="flex items-center">
                <Icon
                  class="mt-2"
                  name="local-flag"
                  :color="option.iconColor"
                />
                <span class="leading-normal font-normal">
                  {{ option.label }}
                </span>
              </div>
            </template>
          </CustomSelect>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('appeals.single.tags')">
          <CustomSelect
            v-model="tags"
            :options="tagsOptions"
            compare-key="value"
            multiple
          >
            <template #option="{ option }">
              <div
                class="text-[#303133] rounded-lg px-2.5 py-1 mb-1.5 w-fit text-xs leading-normal"
                :style="`background-color: ${option.color}`"
              >
                {{ option.label }}
              </div>
            </template>
            <template #selected="{ options }">
              <div class="flex flex-wrap items-center gap-1">
                <div
                  v-for="(option, idx) in options.slice(0, 2)"
                  :key="idx"
                  class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal"
                  :style="`background-color: ${option.color}`"
                >
                  {{ option.label }}
                  <Icon name="local-close" />
                </div>

                <el-tooltip
                  v-if="options.length > 2"
                  placement="top"
                  effect="light"
                >
                  <template #content>
                    <div class="flex flex-col gap-1">
                      <div
                        v-for="(option, idx) in options.slice(2)"
                        :key="idx"
                        class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal"
                        :style="`background-color: ${option.color}`"
                      >
                        {{ option.label }}
                      </div>
                    </div>
                  </template>
                  <div
                    class="text-[#303133] bg-[#F4F4F5] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal cursor-pointer"
                  >
                    +{{ options.length - 2 }}
                  </div>
                </el-tooltip>
              </div>
            </template>
          </CustomSelect>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('appeals.single.device')">
          <div class="flex items-center gap-2">
            <Icon name="local-android" />
            Android (Device ID)
          </div>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('appeals.single.language')">
          <div class="flex items-center">
            <Icon name="local-flag-ru" class="mr-2 w-5" />
            Русский
          </div>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('appeals.single.createdAt')">
          2025-09-15 18:18:59
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="bg-[#FAFAFA] rounded-xl p-4">
      <h3 class="text-xl mb-3 text-black">Таймлайн</h3>
      <el-timeline>
        <el-timeline-item
          v-for="(activity, index) in activities"
          :key="index"
          :timestamp="activity.timestamp"
        >
          <div
            class="flex items-center gap-3"
            v-if="
              activity.type === 'tags_removed' || activity.type === 'tags_added'
            "
          >
            <p
              v-html="
                t('appeals.single.activities.' + activity.type, {
                  name: activity.agent,
                })
              "
            ></p>
            <div class="flex flex-wrap items-center gap-1">
              <div
                v-for="(option, idx) in activity.tags?.slice(0, 2)"
                :key="idx"
                class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal"
                :style="`background-color: ${option.color}`"
              >
                {{ option.label }}
              </div>

              <el-tooltip
                v-if="(activity.tags?.length ?? 0) > 2"
                placement="top"
                effect="light"
              >
                <template #content>
                  <div class="flex flex-col gap-1">
                    <div
                      v-for="(option, idx) in activity.tags?.slice(2)"
                      :key="idx"
                      class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal"
                      :style="`background-color: ${option.color}`"
                    >
                      {{ option.label }}
                    </div>
                  </div>
                </template>
                <div
                  class="text-[#303133] bg-[#F4F4F5] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal cursor-pointer"
                >
                  +{{ (activity.tags?.length ?? 0) - 2 }}
                </div>
              </el-tooltip>
            </div>
          </div>

          <div
            v-html="
              $t('appeals.single.activities.' + activity.type, {
                ...(activity.agent && { name: activity.agent }),
                ...(activity.client && { client: activity.client }),
                ...(activity.priority && {
                  priority: $t(
                    'appeals.single.priorities.' + activity.priority
                  ),
                }),
                ...(activity.status && {
                  status: $t('appeals.single.statuses.' + activity.status),
                }),
              })
            "
            v-else
          ></div>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";

import UserInfo from "@/components/ui/UserInfo.vue";
import CustomSelect from "@/components/ui/CustomSelect.vue";

const { t } = useI18n();

const agent = ref<Object | null>(null);
const priority = ref<Object | null>(null);
const tags = ref<Array<Object> | null>(null);

const agents = [
  {
    avatar: "",
    name: "Тим Азимов",
  },
  {
    avatar: "",
    name: "Алексей Петров",
  },
];

const priorities = [
  {
    label: t("appeals.single.priorities.urgent"),
    value: "urgent",
    iconColor: "#C62A2F",
  },
  {
    label: t("appeals.single.priorities.high"),
    value: "high",
    iconColor: "#FFC53D",
  },
  {
    label: t("appeals.single.priorities.normal"),
    value: "normal",
    iconColor: "#3E63DD",
  },
  {
    label: t("appeals.single.priorities.low"),
    value: "low",
    iconColor: "#BBBBBB",
  },
];

const tagsOptions = [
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
  {
    label: "Финансовые",
    value: "financial",
    color: "#E9E9EB",
  },
  {
    label: "Операционные",
    value: "operative",
    color: "#F2F5FC",
  },
];

const activities = [
  {
    type: "archived",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "rated",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "closed_auto",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "closed",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "tags_removed",
    agent: "Мухаммед",
    tags: [
      {
        label: "Технические",
        value: "technical",
        color: "#FAECD8",
      },
    ],
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "tags_added",
    agent: "Мухаммед",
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
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "priority_changed",
    agent: "Мухаммед",
    priority: "high",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "assigned_admin",
    agent: "Виктор",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "taken_over",
    agent: "Анатолий",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "transferred",
    agent: "Василий",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "unassigned",
    agent: "Василий",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "status_changed",
    status: "inProgress",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "assigned",
    agent: "Мухаммед",
    timestamp: "2023-10-15 18:18:59",
  },
  {
    type: "created",
    client: "Гость234",
    timestamp: "2023-10-15 18:18:59",
  },
];
</script>
