// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxtjs/seo',
    '@nuxt/content',
    'nuxt-content-webmcp',
    '@vueuse/nuxt',
    'motion-v/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: process.env.NUXT_SITE_URL || 'https://devnik.dev',
    name: process.env.NUXT_SITE_NAME || 'Niklas Grieger',
    description: 'Senior Full Stack Engineer specialized in Vue/Nuxt, Node.js and AWS. Builds with AI agents, spec first. Available for remote freelance.',
    defaultLocale: 'en'
  },
  runtimeConfig: {
    site: {
      url: process.env.NUXT_SITE_URL,
      name: process.env.NUXT_SITE_NAME
    }
  },

  compatibilityDate: '2024-11-01',

  // @ts-expect-error nuxt 4 marks `nitro` as `never` at the type level (see @nuxt/schema),
  // but the runtime still honors this block. safe to keep until upstream provides a typed replacement.
  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true
    }
  },

  contentWebmcp: {
    collections: ['blog']
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
