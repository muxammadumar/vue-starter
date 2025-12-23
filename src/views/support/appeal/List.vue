<template>
  <div class="h-full w-full flex flex-col">
    <div
      class="bg-white p-4 rounded-2xl flex items-center justify-between mb-4"
    >
      <h1 class="heading-2">{{ $t("appeals.list.title") }}</h1>
      <el-form :model="filter" class="flex gap-2">
        <el-form-item class="!mb-0 w-60" prop="search">
          <el-input
            :placeholder="$t('common.filter.search.placeholder')"
            v-model="filter.search"
            size="default"
            :suffix-icon="Search"
          />
        </el-form-item>
        <el-form-item class="!mb-0 w-40" prop="status">
          <el-select v-model="filter.status" size="default">
            <el-option :label="$t('common.filter.status.newest')" value="newest" />
            <el-option :label="$t('common.filter.status.oldest')" value="oldest" />
            <el-option
              :label="$t('common.filter.status.byPriority')"
              value="by_priority"
            />
          </el-select>
        </el-form-item>
        <el-form-item class="!mb-0 w-40" prop="agent">
          <el-select v-model="filter.agent" size="default">
            <el-option :label="$t('common.filter.agent.all')" value="all" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <KanbanWrapper class="grow" />
  </div>
</template>

<script setup lang="ts">
import KanbanWrapper from "@/components/ui/Kanban/Wrapper.vue";
import { ref } from "vue";
import { Search } from "@element-plus/icons-vue";

interface IFilter {
  search: string;
  agent: number | "all";
  status: string;
}

const filter = ref<IFilter>({
  search: "",
  agent: "all",
  status: "newest",
});
</script>
