<template>
  <div class="root_style">
    <LoadingBar :loading="loading" position="sticky" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const nuxtApp = useNuxtApp();
const system = useSystemStore();

nuxtApp.hook("page:start", () => {
  system.setLoading(true);
});
nuxtApp.hook("page:finish", () => {
  system.setLoading(false);
});

const loading = computed(() => system.loading);
</script>

<style lang="scss">
.root_style {
  min-height: 100dvh;
  box-sizing: border-box;
}
</style>
