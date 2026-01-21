import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  modules: ["vuetify-nuxt-module", "@nuxt/eslint", "@pinia/nuxt"],

  runtimeConfig: {
    public: {
      apiBase: process.env.VITE_BASE_API,
    },
  },

  typescript: {
    typeCheck: true,
    strict: true,
  },

  eslint: {
    config: {
      standalone: false,
    },
  },

  vuetify: {
    moduleOptions: {
      /* module specific options */
    },
    vuetifyOptions: {
      /* vuetify options */
    },
  },
  css: ["@/assets/styles/global.scss"],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/styles/variable.scss" as *;
            @use "~/assets/styles/mixin.scss" as *;
          `,
        },
      },
    },
  },

  postcss: {
    plugins: {
      autoprefixer: {},
      "postcss-pxtorem": {
        rootValue: 16,
        propList: ["*"],
        minPixelValue: 2,
      },
      "./postcss-zerorem.ts": {},
    },
  },
});
