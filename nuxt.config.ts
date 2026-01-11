// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui'],
  nitro: {
    // REMOVE 'papaparse' from inline if it was there.
    // Instead, we use 'external' to tell Rollup to stay away from it.
    externals: {
      external: ['papaparse']
    }
  },
  // This tells Vite (the dev server) how to handle the dependency
  vite: {
    optimizeDeps: {
      include: ['papaparse']
    }
  },
  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})