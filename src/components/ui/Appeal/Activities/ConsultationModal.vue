<template>
  <el-dialog
    @close="emit('close')"
    v-model="visible"
    title="Самодиагностика 12.04.2025"
    width="80%"
    align-center
  >
    <div class="flex gap-4 max-h-[80vh] overflow-scroll">
      <Information class="!w-[60%] overflow-auto max-h-full" />

      <Chat class="!w-[40%] border border-[#EBEBEB]" hideInput hideRating>
        <template #header>
          <div class="border-b border-[#EBEBEB] pb-3 mb-2">
            <h3 class="text-[#171717] text-base font-medium">ИИ Диагностика</h3>
          </div>
        </template>
      </Chat>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from "vue";
import Information from "../Information.vue";
import Chat from "@/components/ui/Chat/index.vue";

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
    required: true,
  },
});

const emit = defineEmits(["close"]);

const visible = computed(() => props.open);

</script>
