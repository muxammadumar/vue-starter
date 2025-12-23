<template>
  <div class="rounded-xl border border-[#EBEBEB]">
    <div class="flex items-start justify-between gap-2 px-3 py-3.5">
      <textarea
        v-model="message"
        @input="autoResize"
        ref="textareaRef"
        placeholder="Type your message..."
        rows="1"
        class="p-0 w-full text-[14px] text-[#171717] !font-normal leading-5 focus:outline-0 resize-none overflow-hidden"
      />
      <Icon name="local-send" class="flex-shrink-0" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
const textareaRef = ref(null);

const autoResize = () => {
  const textarea = textareaRef.value;
  if (textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }
};
</script>