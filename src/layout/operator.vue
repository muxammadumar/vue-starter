<template>
  <el-container>
    <el-header>
      <OpHeader />
    </el-header>
    <el-main class="p-6 bg-[#F7F7F7]">
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup lang="ts">
import OpHeader from "@/components/layout/OpHeader.vue";
</script>
