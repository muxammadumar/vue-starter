<template>
  <div
    class="bg-white rounded-3xl h-full w-full flex items-center justify-center"
  >
    <div class="flex flex-col items-center text-center max-w-[400px]">
      <img src="@/assets/images/lupe.png" alt="lupe" class="w-30 mb-6" />
      <h2 class="text-2xl font-medium mb-3 text-[#171717]">
        {{ $t("operator.consultation.searching") }}
      </h2>
      <p class="text-base text-[#606266] mb-6">
        {{ $t("operator.consultation.searchingDesc") }}
      </p>
    </div>
  </div>
</template>
