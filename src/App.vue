<script setup lang="ts"></script>

<template>
  <el-config-provider
    :size="'large'"
    :form="{
      labelPosition: 'top',
    }"
  >
    <router-view />
  </el-config-provider>
</template>
