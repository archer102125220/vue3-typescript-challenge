<script setup lang="ts">
const { logout } = useAuth();
</script>
<template>
  <v-toolbar extended>
    <div>
      <v-toolbar-title text="帳號管理系統" />
    </div>

    <template v-slot:append>
      <v-btn icon="mdi-logout" @click="logout"></v-btn>
    </template>
  </v-toolbar>
</template>
<style lang="scss"></style>
