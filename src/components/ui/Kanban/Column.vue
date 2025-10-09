<template>
  <div class="w-full bg-white rounded-3xl p-3.5">
    <div>
      <el-tag :class="['custom-tag', props.className]" size="default" round>
        {{ props.title }}
      </el-tag>
      <span class="ml-2 text-black font-medium text-sm">{{
        items?.length || 0
      }}</span>
    </div>

    <draggable
      v-model="items"
      group="appeals"
      item-key="id"
      class="mt-4 flex flex-col gap-3"
      ghost-class="drag-ghost"
      drag-class="dragging"
      :animation="200"
      chosen-class="drag-chosen"
      :swapThreshold="0.65"
    >
      <!-- :fallbackOnBody="true" -->
      <template #item="{ element }">
        <Item :appeal="element" />
      </template>
    </draggable>
  </div>
</template>

<script setup lang="ts">
import type { IAppeal } from "@/types";
import Item from "./Item.vue";
import draggable from "vuedraggable";

const props = defineProps({
  title: { type: String, required: true },
  className: { type: String, required: false },
  items: { type: Array as () => IAppeal[], required: false },
});

const items = defineModel<IAppeal[]>("items");
</script>

<style lang="scss">
.custom-tag {
  font-size: 14px;
  border: none;
  &.new {
    color: #fb3748;
    background-color: #ffebec;
  }
  &.in-progress {
    color: #7d52f4;
    background-color: #efebff;
  }
  &.closed {
    color: #7b7b7b;
    background-color: #f5f5f5;
  }
}
</style>
