<template>
  <el-dialog
    @close="emit('close')"
    v-model="visible"
    title="Самодиагностика 12.04.2025"
    width="80%"
    align-center
  >
    <div class="flex gap-4 max-h-[80vh] overflow-scroll">
      <div class="!w-[60%] overflow-auto max-h-full">
        <div class="flex items-stretch justify-between gap-3 mb-3">
          <div class="w-1/2 bg-[#FAFAFA] rounded-xl flex gap-4 p-3">
            <Icon name="local-medical-plus" size="48" />
            <div>
              <p class="text-sm text-[#5C5C5C] mb-1">
                Обратитесь к специалисту:
              </p>
              <p class="text-sm text-[#171717] font-medium">
                Терапевт <br />
                Гастроэнтеролог
              </p>
            </div>
          </div>
          <div class="w-1/2 bg-[#FAFAFA] rounded-xl flex gap-4 p-3">
            <div class="w-12 h-12">
              <Icon name="local-medical-calendar" size="48" />
            </div>
            <div>
              <p class="text-sm text-[#5C5C5C] mb-1">Критичность:</p>
              <p class="text-sm text-[#171717] font-medium">
                Достаточно плановой медицинской помощи
              </p>
            </div>
          </div>
        </div>
        <el-collapse v-model="activeName" accordion>
          <el-collapse-item title="Грипп" name="flu">
            <p class="mb-3 text-[#5C5C5C] text-sm">
              Грипп, широко известный как простуда, - это вирусная инфекция,
              поражающая дыхательную систему, включая нос, горло и легкие
            </p>
            <div class="p-4 bg-[#FAFAFA] rounded-xl">
              <p class="text-[#171717] text-base font-medium mb-4">
                Совпадающие симптомы
              </p>
              <ul class="list-disc text-[#5C5C5C] text-sm pl-3 font-normal">
                <li class="mb-2">Боль в горле</li>
                <li class="mb-2">Заложенность носа</li>
                <li class="mb-2">Кашель с выделением мокроты</li>
                <li class="mb-2">Ощущение жара</li>
                <li class="mb-2">Озноб</li>
                <li>Кашель усиливается ночью и утром</li>
              </ul>
            </div>
          </el-collapse-item>
          <el-collapse-item title="Острый бронхит" name="bronchitis">
            <p class="mb-3 text-[#5C5C5C] text-sm">
              Грипп, широко известный как простуда, - это вирусная инфекция,
              поражающая дыхательную систему, включая нос, горло и легкие
            </p>
            <div class="p-4 bg-[#FAFAFA] rounded-xl">
              <p class="text-[#171717] text-base font-medium mb-4">
                Совпадающие симптомы
              </p>
              <ul class="list-disc text-[#5C5C5C] text-sm pl-3 font-normal">
                <li class="mb-2">Боль в горле</li>
                <li class="mb-2">Заложенность носа</li>
                <li class="mb-2">Кашель с выделением мокроты</li>
                <li class="mb-2">Ощущение жара</li>
                <li class="mb-2">Озноб</li>
                <li>Кашель усиливается ночью и утром</li>
              </ul>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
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
import { computed, ref } from "vue";
// import Information from "../Information.vue";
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

const activeName = ref("1");
</script>
