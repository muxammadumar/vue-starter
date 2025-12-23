<template>
  <div class="h-full">
    <div class="flex gap-2 mb-4">
      <div
        @click="activeTab = tab.value"
        v-for="tab in tabs"
        :key="tab.value"
        class="px-3 py-1 text-sm rounded-[10px] cursor-pointer select-none transition-all"
        :class="
          activeTab === tab.value
            ? 'bg-[#FFD9D9] text-[#E93544]'
            : 'text-[#909399] bg-[#FAFAFA]'
        "
      >
        {{ tab.title }}
      </div>
    </div>
    <div v-if="activeTab === 'clinicRecords'" class="space-y-3 overflow-auto max-h-full">
      <div
        v-for="record in records"
        :key="record.id"
        class="p-4 bg-[#FAFAFA] rounded-xl"
      >
        <p class="text-[#171717] text-base mb-1">
          {{ record.title }}
        </p>
        <p class="text-[#5C5C5C] text-base mb-4">
          {{ record.description }}
        </p>
        <p class="text-[#E93544] text-sm mb-4">
          {{ record.status }}
        </p>
        <div class="flex items-center justify-between">
          <p class="text-[#A3A3A3] text-sm">
            {{ record.date }}
          </p>
          <p class="text-[#A3A3A3] text-sm">
            {{ record.clinic }}
          </p>
        </div>
      </div>
    </div>
    <div v-if="activeTab === 'symptoms'" class="space-y-3 overflow-auto max-h-full">
      <div
        @click="symptomModalOpen = true"
        v-for="symptom in symptoms"
        :key="symptom.id"
        class="p-4 bg-[#FAFAFA] rounded-xl"
      >
        <div class="flex items-center justify-between mb-4">
          <p class="text-base text-[#171717]">Проверка симптомов</p>
          <Icon name="local-link-arrow" />
        </div>
        <div class="mb-4">
          {{ $t("user.details." + symptom.gender) }}, {{ symptom.age }}
          {{ $t("common.date.year") }} -
          <span class="text-[#E93544]">{{ symptom.symptoms.join(", ") }}</span>
        </div>
        <p class="text-[#A3A3A3] text-sm">{{ symptom.date }}</p>
      </div>
    </div>
    <div v-if="activeTab === 'onlineConsultations'" class="space-y-3 overflow-auto max-h-full">
      <div
        @click="consultationModalOpen = true"
        v-for="onlineConsultation in onlineConsultations"
        :key="onlineConsultation.id"
        class="p-4 bg-[#FAFAFA] rounded-xl cursor-pointer"
      >
        <div class="flex items-center justify-between mb-1">
          <p class="text-base text-[#171717]">Онлайн консультация</p>
          <Icon name="local-link-arrow" />
        </div>
        <p class="text-base text-[#5C5C5C] mb-4">
          Терапевт: {{ onlineConsultation.doctor }}
        </p>

        <p class="text-[#A3A3A3] text-sm mb-4">
          {{ onlineConsultation.result }}
        </p>

        <p class="text-[#A3A3A3] text-sm">{{ onlineConsultation.date }}</p>
      </div>
    </div>
  </div>
  <SymptomModal :open="symptomModalOpen" @close="symptomModalOpen = false" />
  <ConsultationModal
    :open="consultationModalOpen"
    @close="consultationModalOpen = false"
  />
</template>

<script setup lang="ts">
import { ref } from "vue";
import SymptomModal from "./SymptomModal.vue";
import ConsultationModal from "./ConsultationModal.vue";

const symptomModalOpen = ref(false);
const consultationModalOpen = ref(false);

const activeTab = ref("clinicRecords");

const tabs = [
  {
    title: "Записи в клинику",
    value: "clinicRecords",
  },
  {
    title: "Проверка симптомов",
    value: "symptoms",
  },
  {
    title: "Онлайн консультации",
    value: "onlineConsultations",
  },
];

const records = [
  {
    id: 1,
    title: "Консультация врача",
    description: "Кардиолог: Мухаббат Уктамова",
    status: "Заключение врача выдано",
    date: "12 Ноября, 2024",
    clinic: "Akfa Medline",
  },
  {
    id: 2,
    title: "Услуги: Лаборатория – Сдача Анализов",
    description: "Витамин D, T3, T4",
    status: "Анализы отправлены",
    date: "15 Ноября, 2024",
    clinic: "Akfa Medline",
  },
  {
    id: 3,
    title: "Услуги: СПА Центр",
    description: "Массаж всего тела",
    status: "Услуга оказана",
    date: "18 Ноября, 2024",
    clinic: "Akfa Medline",
  },
  {
    id: 3,
    title: "Услуги: СПА Центр",
    description: "Массаж всего тела",
    status: "Услуга оказана",
    date: "18 Ноября, 2024",
    clinic: "Akfa Medline",
  },
  {
    id: 3,
    title: "Услуги: СПА Центр",
    description: "Массаж всего тела",
    status: "Услуга оказана",
    date: "18 Ноября, 2024",
    clinic: "Akfa Medline",
  },
];

const symptoms = [
  {
    id: 1,
    gender: "male",
    age: 36,
    symptoms: ["Головная боль", "Головокружение"],
    date: "12 Ноября, 2024",
  },
  {
    id: 2,
    gender: "male",
    age: 36,
    symptoms: ["Головная боль", "Головокружение"],
    date: "12 Ноября, 2024",
  },
  {
    id: 3,
    gender: "male",
    age: 36,
    symptoms: ["Головная боль", "Головокружение"],
    date: "12 Ноября, 2024",
  },
  {
    id: 4,
    gender: "male",
    age: 36,
    symptoms: ["Головная боль", "Головокружение"],
    date: "12 Ноября, 2024",
  },
  {
    id: 4,
    gender: "male",
    age: 36,
    symptoms: ["Головная боль", "Головокружение"],
    date: "12 Ноября, 2024",
  },
  {
    id: 4,
    gender: "male",
    age: 36,
    symptoms: ["Головная боль", "Головокружение"],
    date: "12 Ноября, 2024",
  },
];

const onlineConsultations = [
  {
    id: 1,
    doctor: "Мухаббат Уктамова",
    result: "Без рекомендаций врача",
    date: "12 Ноября, 2024",
  },
  {
    id: 2,
    doctor: "Мухаббат Уктамова",
    result: "Без рекомендаций врача",
    date: "12 Ноября, 2024",
  },
  {
    id: 3,
    doctor: "Мухаббат Уктамова",
    result: "Без рекомендаций врача",
    date: "12 Ноября, 2024",
  },
  {
    id: 4,
    doctor: "Мухаббат Уктамова",
    result: "Без рекомендаций врача",
    date: "12 Ноября, 2024",
  },
  {
    id: 4,
    doctor: "Мухаббат Уктамова",
    result: "Без рекомендаций врача",
    date: "12 Ноября, 2024",
  },
];
</script>
