<template>
  <div
    class="bg-white rounded-3xl h-full w-full flex items-center justify-center"
  >
    <div class="flex flex-col items-center text-center max-w-[400px]">
      <img src="@/assets/images/clock.png" alt="clock" class="w-30 mb-6" />
      <h1
        class="text-5xl font-bold mb-3 transition-colors duration-300"
        :class="remainingTime <= 120 ? 'text-red-600' : 'text-[#0E0F0C]'"
      >
        {{ formattedTime }}
      </h1>
      <p
        class="text-base mb-6 transition-colors duration-300"
        :class="remainingTime <= 120 ? 'text-red-500' : 'text-[#606266]'"
      >
        <template v-if="remainingTime <= 120">
          {{ $t("operator.consultation.breakEndingSoon") }}
        </template>
        <template v-else>
          {{ $t("operator.consultation.breakDesc") }}
        </template>
      </p>
      <el-button class="w-80 !py-[23px]" type="primary" size="large">
        {{ $t("operator.consultation.goOnline") }}
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";

const remainingTime = ref(600);
let timerInterval: ReturnType<typeof setInterval> | undefined = undefined;

const formattedTime = computed(() => {
  const minutes = Math.floor(remainingTime.value / 60);
  const seconds = remainingTime.value % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
});

const startTimer = () => {
  timerInterval = setInterval(() => {
    if (remainingTime.value > 0) {
      remainingTime.value--;
    } else {
      clearInterval(timerInterval);
    }
  }, 1000);
};

onMounted(() => {
  startTimer();
});

onBeforeUnmount(() => {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
});
</script>
