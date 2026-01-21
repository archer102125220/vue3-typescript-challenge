<script setup lang="ts"></script>
<template>
  <div class="manage_layout">
    <LayoutManageHeader />
    <main class="manage_layout-content">
      <slot />
    </main>
  </div>
</template>
<style lang="scss">
.manage_layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
