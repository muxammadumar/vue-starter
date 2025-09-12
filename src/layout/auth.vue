<template>
  <el-container>
    <el-header>
      <AuthHeader />
    </el-header>
    <el-main class="!flex items-center justify-center">
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup lang="ts">
import AuthHeader from "@/components/layout/AuthHeader.vue";
</script>
