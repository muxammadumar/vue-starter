import { ref, onMounted, onUnmounted } from "vue";
import { useAuthStore } from "@/store/auth";

export function useIdle(timeout = 30 * 60 * 1000) {
  const authStore = useAuthStore();
  const isIdle = ref(false);
  let timer: number | undefined;

  const resetTimer = () => {
    isIdle.value = false;
    if (timer) clearTimeout(timer);
    timer = window.setTimeout(() => {
      isIdle.value = true;
      authStore.lockSection();
    }, timeout);
  };

  const activityEvents = [
    "mousemove",
    "keydown",
    "click",
    "scroll",
    "touchstart",
  ];

  onMounted(() => {
    activityEvents.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );
    resetTimer();
  });

  onUnmounted(() => {
    activityEvents.forEach((event) =>
      window.removeEventListener(event, resetTimer)
    );
    if (timer) clearTimeout(timer);
  });

  return { isIdle, resetTimer };
}
