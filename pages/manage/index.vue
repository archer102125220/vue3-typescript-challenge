<script setup lang="ts">
import type { Account } from "@/types/api";

definePageMeta({
  layout: "manage",
});

const system = useSystemStore();

const {
  data: dataList,
  pending,
  error,
} = useAsyncData<Account[]>("user_list", () =>
  $fetch(`${import.meta.env.VITE_API_BASE}/accounts`),
);

watchEffect(() => {
  system.setLoading(pending.value);
});
</script>
<template>
  <div class="manage_page">
    <div class="manage_page-toolbar">
      <v-text-field label="搜尋帳號" />
      <div class="manage_page-toolbar-btn">
        <v-btn>搜尋</v-btn>
        <v-btn>新增</v-btn>
      </div>
    </div>

    <v-card v-for="data in dataList" :key="data.id">
      <v-card-title>{{ data.name }}</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="data.name"
              label="姓名"
              disabled
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="data.email"
              label="信箱"
              disabled
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="data.roleLevel"
              label="角色"
              disabled
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="data.status"
              label="狀態"
              disabled
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <v-card v-if="!dataList?.length">
      <v-card-title>目前沒有使用者</v-card-title>
    </v-card>
  </div>
</template>
<style lang="scss" scoped>
.manage_page {
  max-width: 100dvw;
  margin: 0 auto;

  &-toolbar {
    display: flex;
    flex-direction: row;

    margin: 16px;
    width: 95dvw;
  }
}
</style>
