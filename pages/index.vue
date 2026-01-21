<script setup lang="ts">
// Page meta
definePageMeta({
  layout: "default",
});

const { login } = useAuth();
const username = ref("");
const password = ref("");
const loading = ref(false);
const errorMsg = ref("");

const handleLogin = async () => {
  loading.value = true;
  errorMsg.value = "";
  try {
    await login({ username: username.value, password: password.value });
    // Navigate to manage page or stay here? Assuming manage based on context
    // If index IS login, then we should go somewhere else.
    // User context suggests "manage" accounts system.
    navigateTo("/manage");
  } catch (e: unknown) {
    const error = e as { data?: { message?: string } };
    if (error && typeof error === "object" && "data" in error) {
      errorMsg.value = error.data?.message || "Login failed";
    } else {
      errorMsg.value = "Login failed";
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <v-container class="login_page">
    <v-card width="400" class="pa-4">
      <v-card-title class="text-center">Login</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="handleLogin">
          <v-text-field
            v-model="username"
            label="Username"
            prepend-inner-icon="mdi-account"
            variant="outlined"
            required
          ></v-text-field>
          <v-text-field
            v-model="password"
            label="Password"
            prepend-inner-icon="mdi-lock"
            variant="outlined"
            type="password"
            required
          ></v-text-field>
          <v-alert v-if="errorMsg" type="error" variant="tonal" class="mb-4">
            {{ errorMsg }}
          </v-alert>
          <v-btn type="submit" color="primary" block :loading="loading">
            Login
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<style lang="scss" scoped>
.login_page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 90vh;
  margin: auto;
}
</style>
