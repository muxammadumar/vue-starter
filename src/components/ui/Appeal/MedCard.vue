<template>
  <div class="space-y-3">
    <div class="bg-[#FAFAFA] rounded-xl p-4">
      <UserInfo src="" name="Александра Николаева" class="mb-6" />
      <el-descriptions :column="1" label-width="260">
        <el-descriptions-item :label="$t('user.details.birthDate')">
          19.04.1980 (45 {{ $t("common.date.year") }})
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.gender')">
          {{ $t("user.details.female") }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="bg-[#FAFAFA] rounded-xl p-4">
      <el-descriptions :column="1" label-width="260">
        <el-descriptions-item :label="$t('user.details.height')">
          175 {{ $t("user.details.sm") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.weight')">
          65 {{ $t("user.details.kg") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.bmi')">
          1.2
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.recentWeightChange')">
          1.2
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.smoking')">
          {{ $t("user.details.doesntSmoke") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.alcohol')">
          {{ $t("user.details.doesntDrink") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.profession')">
          <p class="text-[#909399]">
            {{ $t("user.details.notSpecified") }}
          </p>
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.medicalAccessibility')">
          Ташкент
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.physicalActivity')">
          {{ $t("user.details.running") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.avarageSleepLength')">
          7 {{ $t("user.details.hours") }}
        </el-descriptions-item>
        <el-descriptions-item :label="$t('user.details.diet')">
          {{ $t("user.details.sugar") }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="bg-[#FAFAFA] rounded-xl p-4">
      <el-descriptions :column="1">
        <el-descriptions-item
          :label="$t('user.details.chronicDiseases')"
          label-class-name="!w-[260px] !min-w-[260px]"
        >
          <div class="flex items-center flex-wrap gap-2">
            <div
              v-for="(disease, idx) in chronicDiseases"
              :key="idx"
              class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal bg-[#FAECD8]"
            >
              {{ disease }}
            </div>
          </div>
        </el-descriptions-item>
        <el-descriptions-item
          :label="$t('user.details.surgeries')"
          label-class-name="!w-[260px] !min-w-[260px]"
        >
          <div class="flex items-center flex-wrap gap-2">
            <div
              v-for="(disease, idx) in surgeries"
              :key="idx"
              class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal bg-[#FDE2E2]"
            >
              {{ disease }}
            </div>
          </div>
        </el-descriptions-item>
        <el-descriptions-item
          :label="$t('user.details.surgeries')"
          label-class-name="!w-[260px] !min-w-[260px]"
        >
          <div class="flex items-center flex-wrap gap-2">
            <div
              v-for="(drug, idx) in drugs"
              :key="idx"
              class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal bg-[#E1F3D8]"
            >
              {{ drug }}
            </div>
          </div>
        </el-descriptions-item>
        <el-descriptions-item
          :label="$t('user.details.allergies')"
          label-class-name="!w-[260px] !min-w-[260px]"
        >
          <div class="flex items-center flex-wrap gap-2">
            <div
              v-for="(allergy, idx) in allergies"
              :key="idx"
              class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal bg-[#E9E9EB]"
            >
              {{ allergy }}
            </div>
          </div>
        </el-descriptions-item>
        <el-descriptions-item
          :label="$t('user.details.vaccines')"
          label-class-name="!w-[260px] !min-w-[260px]"
        >
          <div class="flex items-center flex-wrap gap-2">
            <div
              v-for="(vaccine, idx) in vaccines"
              :key="idx"
              class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal bg-[#F2F5FC]"
            >
              {{ vaccine }}
            </div>
          </div>
        </el-descriptions-item>
        <el-descriptions-item
          :label="$t('user.details.familyHistory')"
          label-class-name="!w-[260px] !min-w-[260px]"
        >
          <div class="flex items-center flex-wrap gap-2">
            <div
              v-for="(member, idx) in family"
              :key="idx"
              class="text-[#303133] rounded-lg px-2.5 py-1 w-fit text-xs leading-normal bg-[#E1F3D8]"
            >
              {{ member }}
            </div>
          </div>
        </el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>

<script setup lang="ts">
import UserInfo from "../UserInfo.vue";
import { ref } from "vue";

const chronicDiseases = ref([
  "Кардиологические",
  "Диафрагмальные",
  "Неврологические",
  "Эндокринные",
  "Респираторные",
  "Психические",
  "Опорно-двигательные",
]);

const surgeries = ref(["Кардиологические", "Диафрагмальные"]);

const drugs = ref([
  "Парацетамол 500мг - 3 раза в день",
  "Кларитромицин 250мг - 2 раза в день",
  "Ибупрофен 200мг - 4 раза в день",
]);

const allergies = ref([
  "Дерматологические",
  "Астматические",
  "Аутоиммунные",
  "Пищевые",
]);

const vaccines = ref([
  "Нефрологические",
  "Гематологические",
  "Иммунологические",
  "Офтальмологические",
]);

const family = ref([
  "отец — артериальная гипертензия",
  "мать — сахарный диабет 2 типа",
  "аллергические заболевания",
  "онкозаболевания расстройства",
]);
</script>
