<template>
  <div
    @click="
      router.push({ name: 'AppealSingle', params: { appealId: appeal.id } })
    "
    class="bg-[#FAFAFA] p-3 rounded-xl relative group cursor-pointer"
  >
    <p class="text-[#171717] font-medium mb-3 text-base">
      {{ $t("appeals.list.ticket") + " #" + appeal.number }}
    </p>
    <div class="flex items-center justify-between mb-2">
      <p class="text-sm text-[#909399] mb-2">
        {{ appeal.last_message }}
      </p>
      <div
        v-if="appeal.unread_messages"
        class="px-1.5 rounded-full bg-[#E93544] text-white text-xs"
      >
        {{ appeal.unread_messages }}
      </div>
    </div>
    <p class="text-xs text-[#909399] mb-3">10 минут назад</p>
    <div v-if="appeal.assigned_to" class="flex">
      <el-avatar class="mr-2" :size="24" :src="appeal.assigned_to" />
      <!-- <el-avatar class="mr-2" :size="24" :src="appeal.assigned_to?.avatar" /> -->
      <p class="text-sm text-[#303133]">
        {{ appeal.assigned_to?.id ?? "ism familya" }}
      </p>
    </div>
    <div v-else class="flex w-full">
      <p class="text-[#909399] text-sm group-hover:hidden transition-all leading-8">
        {{ $t("appeals.list.unassigned") }}
      </p>

      <el-button
        @click.stop="setAssignedTo()"
        type="primary"
        size="default"
        class="w-full !hidden group-hover:!block transition-all"
      >
        {{ $t("common.button.assignToMe") }}
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IAppeal } from "@/types";
import { useRouter } from "vue-router";

const router = useRouter();

defineProps({
  appeal: {
    type: Object as () => IAppeal,
    required: true,
  },
});

const setAssignedTo = () => {
  console.log("setAssignedTo");
};
</script>

<style lang="scss">
.drag-ghost {
  border: 1px solid #eaeaea;
  background: white;
  * {
    opacity: 0;
  }
}
</style>
