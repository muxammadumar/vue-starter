<template>
  <div class="mb-3">
    <div
      v-if="message.type === 'text'"
      class="px-3 py-2 rounded-2xl text-[#303133] max-w-[80%] w-fit"
      :class="{
        'bg-[#FFECEC] rounded-bl-sm mr-auto': message.sender === 'notme',
        'bg-[#FAFAFA] rounded-br-sm ml-auto': message.sender === 'me',
      }"
    >
      {{ message.message }}
      <div
        v-if="message.sender === 'me'"
        class="flex justify-end gap-1 text-right text-xs text-[#A3A3A3]"
      >
        {{ dayjs(message.createdAt).format("HH:mm") }}
        <Icon v-if="message.status === 'sending'" name="local-clock" />
        <Icon v-else name="local-double-check" />
      </div>
    </div>

    <div
      v-else-if="message.type === 'image'"
      class="relative border-2 rounded-2xl max-w-[80%] w-fit overflow-hidden"
      :class="{
        'border-[#FFECEC] rounded-bl-sm mr-auto': message.sender === 'notme',
        'border-[#FAFAFA] rounded-br-sm ml-auto': message.sender === 'me',
      }"
    >
      <ProgressiveImage
        :src="message.image"
        :placeholder="message.placeholder"
        class=""
      />
      <div
        class="absolute bottom-2 right-2 rounded-2xl text-right text-xs text-white px-1.5 py-1 bg-[#1D1D1F] opacity-45"
      >
        {{ dayjs(message.createdAt).format("HH:mm") }}
      </div>
    </div>
    <p
      class="text-[#909399] text-xs italic text-right mt-1"
      v-if="message.status === 'sending'"
    >
      Sending...
    </p>
  </div>
</template>

<script setup lang="ts">
import dayjs from "dayjs";
import ProgressiveImage from "@/components/ui/ProgressiveImage.vue";
import type { IMessage } from "@/types";

interface Props {
  message: IMessage;
}

defineProps<Props>();
</script>
