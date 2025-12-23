<template>
  <el-form ref="formRef" :model="form" label-position="top" class="px-5 py-6">
    <h1 class="mb-8 text-2xl font-medium">Детали консультации</h1>
    <el-collapse v-model="activeCollapse">
      <el-collapse-item title="Профиль и образ жизни" name="1">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="Рост (CM)">
              <el-input
                size="large"
                v-model="form.height"
                placeholder="Если пациент измерял"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Вес (KG)">
              <el-input
                size="large"
                v-model="form.weight"
                placeholder="Если пациент измерял"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="ИМТ (Автоматически)">
              <el-input
                size="large"
                v-model="form.bmi"
                disabled
                placeholder="Индекс считается из веса и роста"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Недавнее изменение веса (>5%)">
              <el-select
                size="large"
                v-model="form.recentWeightChange"
                placeholder="Не менялся"
              >
                <el-option label="Не менялся" value="no_change" />
                <el-option label="Увеличился" value="increased" />
                <el-option label="Уменьшился" value="decreased" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Курение">
              <el-select
                size="large"
                v-model="form.smoking"
                placeholder="Не курит"
              >
                <el-option label="Не курит" value="no" />
                <el-option label="Курит" value="yes" />
                <el-option label="Бросил курить" value="quit" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Употребление алкоголя">
              <el-select
                size="large"
                v-model="form.alcohol"
                placeholder="Не употребляет"
              >
                <el-option label="Не употребляет" value="no" />
                <el-option label="Умеренно" value="moderate" />
                <el-option label="Часто" value="frequent" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Профессия">
              <el-input
                size="large"
                v-model="form.profession"
                placeholder="Укажите профессию пациента"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Доступность мед. услуг (Локация)">
              <el-select
                size="large"
                v-model="form.medAccess"
                placeholder="Выберите вариант"
              >
                <el-option label="Городская больница" value="city_hospital" />
                <el-option
                  label="Районная поликлиника"
                  value="district_clinic"
                />
                <el-option label="Частная клиника" value="private_clinic" />
                <el-option label="Удаленная местность" value="remote_area" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Физ. активность">
              <el-select
                size="large"
                v-model="form.physicalActivity"
                placeholder="Выберите вариант"
              >
                <el-option label="Низкая" value="low" />
                <el-option label="Умеренная" value="moderate" />
                <el-option label="Высокая" value="high" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Средняя продолжительность сна">
              <el-select
                size="large"
                v-model="form.sleep"
                placeholder="Выберите вариант"
              >
                <el-option label="Менее 6 часов" value="less_6" />
                <el-option label="6-8 часов" value="6_8" />
                <el-option label="Более 8 часов" value="more_8" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Диета (Приложите питании)">
              <el-select
                size="large"
                v-model="form.diet"
                placeholder="Выберите вариант"
              >
                <el-option label="Обычная" value="regular" />
                <el-option label="Диетическая" value="diet" />
                <el-option label="Веганская" value="vegan" />
                <el-option label="Специальная" value="special" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-collapse-item>

      <!-- Section 2: History and Risks -->
      <el-collapse-item title="История и риски" name="2">
        <el-row :gutter="16">
          <el-col :span="24">
            <el-form-item label="Хронические заболевания">
              <el-input
                size="large"
                v-model="form.chronicDiseases"
                placeholder="Найдите и добавьте хронические заболевания по МКБ-11"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Операции">
              <el-input
                size="large"
                v-model="form.operations"
                placeholder="Найдите и выберите операции"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Принимаемые медикаменты">
              <el-input
                size="large"
                v-model="form.medications"
                placeholder="Найдите и выберите медикаменты"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Частота приема медикаментов">
              <el-select
                size="large"
                v-model="form.medFrequency"
                placeholder="Выберите частоту"
              >
                <el-option label="Ежедневно" value="daily" />
                <el-option label="По необходимости" value="as_needed" />
                <el-option label="Еженедельно" value="weekly" />
                <el-option label="Ежемесячно" value="monthly" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Аллергии">
              <el-input
                size="large"
                v-model="form.allergies"
                placeholder="Уточнение аллергий (лекарства, продукты, другие вещества)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Вакцинация">
              <el-input
                size="large"
                v-model="form.vaccination"
                placeholder="Уточнение аллергий (лекарства, продукты, другие вещества)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Семейный анамнез">
              <el-input
                size="large"
                v-model="form.familyHistory"
                placeholder="Уточнение истории заболеваний в семье"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Репродуктивный статус">
              <el-select
                size="large"
                v-model="form.reproductiveStatus"
                placeholder="Выберите вариант"
              >
                <el-option label="Не применимо" value="not_applicable" />
                <el-option
                  label="Менструальный цикл регулярный"
                  value="regular_cycle"
                />
                <el-option
                  label="Менструальный цикл нерегулярный"
                  value="irregular_cycle"
                />
                <el-option label="Беременность" value="pregnant" />
                <el-option label="Менопауза" value="menopause" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-collapse-item>

      <!-- Section 3: Consultation Protocol -->
      <el-collapse-item title="Протокол консультации" name="3">
        <el-row :gutter="16">
          <el-col :span="24">
            <el-form-item label="Жалобы*">
              <el-input
                type="textarea"
                :rows="3"
                v-model="form.complaints"
                placeholder="Краткое описание проблем со слов пациента"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Температура">
              <el-select
                size="large"
                v-model="form.temperature"
                placeholder="Если пациент измерял"
              >
                <el-option label="36.6°C" value="36.6" />
                <el-option label="37.0°C" value="37.0" />
                <el-option label="37.5°C" value="37.5" />
                <el-option label="38.0°C" value="38.0" />
                <el-option label="Другое" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Пульс">
              <el-select
                size="large"
                v-model="form.pulse"
                placeholder="Если пациент измерял"
              >
                <el-option label="60-80" value="60-80" />
                <el-option label="80-100" value="80-100" />
                <el-option label="100-120" value="100-120" />
                <el-option label="Другое" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Давление">
              <el-select
                size="large"
                v-model="form.pressure"
                placeholder="Если пациент измерял"
              >
                <el-option label="110/70" value="110/70" />
                <el-option label="120/80" value="120/80" />
                <el-option label="140/90" value="140/90" />
                <el-option label="Другое" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Сатурация">
              <el-select
                size="large"
                v-model="form.saturation"
                placeholder="Если пациент измерял"
              >
                <el-option label="95-97%" value="95-97" />
                <el-option label="98-100%" value="98-100" />
                <el-option label="Ниже 95%" value="below-95" />
                <el-option label="Другое" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Предполагаемый диагноз">
              <el-input
                size="large"
                v-model="form.diagnosis"
                placeholder="Основываясь на жалобах и предоставленных данных"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Категория критичности*">
              <el-select
                v-model="form.criticalCategory"
                placeholder="Легкие, умеренные, тяжелые или критические для жизни симптомы"
              >
                <el-option label="Легкие симптомы" value="mild" />
                <el-option label="Умеренные симптомы" value="moderate" />
                <el-option label="Тяжелые симптомы" value="severe" />
                <el-option label="Критические для жизни" value="critical" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Рекомендации и план дальнейших действий*">
              <el-input
                type="textarea"
                :rows="4"
                v-model="form.recommendations"
                placeholder="Рекомендации по лечению"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Рекомендуемый специалист">
              <el-input
                size="large"
                v-model="form.recommendedSpecialist"
                placeholder="Направление на диагностику и анализы (если необходимо)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Рекомендуемые обследования и анализы">
              <el-input
                size="large"
                v-model="form.recommendedExaminations"
                placeholder="Направление на диагностику и анализы (если необходимо)"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-button size="large" @click="generatePDF" class="w-full">
          Отправить файл рекомендаций в чат
        </el-button>
      </el-collapse-item>
    </el-collapse>
    <el-button class="w-full !py-[23px]" type="primary" size="large">
      {{ $t("operator.consultation.finish") }}
    </el-button>
  </el-form>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";

const activeCollapse = ref("3");

const form = reactive({
  height: "",
  weight: "",
  bmi: "",
  recentWeightChange: "",
  smoking: "",
  alcohol: "",
  profession: "",
  medAccess: "",
  physicalActivity: "",
  sleep: "",
  diet: "",
  chronicDiseases: "",
  operations: "",
  medications: "",
  medFrequency: "",
  allergies: "",
  vaccination: "",
  familyHistory: "",
  reproductiveStatus: "",
  complaints: "",
  temperature: "",
  pulse: "",
  pressure: "",
  saturation: "",
  diagnosis: "",
  criticalCategory: "",
  recommendations: "",
  recommendedSpecialist: "",
  recommendedExaminations: "",
});

const generatePDF = () => {
  // Implement PDF generation logic here
};
</script>
