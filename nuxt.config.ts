// https://nuxt.com/docs/api/configuration/nuxt-config
import { sportifPillarPaths } from './app/data/sportifPage'

const prerenderedPaths = [
  '/',
  '/contact',
  '/rdv',
  '/audit',
  '/stations',
  '/sportif',
  ...sportifPillarPaths,
  '/club',
  '/club/monitoring',
  '/club/staffing',
  '/club/evenementiel',
  '/equipe',
  '/entreprise',
  '/entreprise/audit',
  '/entreprise/formation',
  '/entreprise/conception',
  '/mentions-legales',
  '/cgu',
  '/confidentialite',
]

export default defineNuxtConfig({
  ssr: true,

  // 3000 is often already taken on this machine.
  devServer: {
    port: 3100,
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxtjs/seo',
    '@nuxt/fonts',
  ],

  // Avoid better-sqlite3 on Vercel (native bindings fail in serverless). Requires Node ≥ 22.5.
  content: {
    experimental: { sqliteConnector: 'native' },
  },

  ui: {
    fonts: false,
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: '',
  },

  icon: {
    serverBundle: {
      collections: ['material-symbols', 'material-symbols-light'],
    },
  },

  devtools: { enabled: process.env.NODE_ENV === 'development' },
  compatibilityDate: '2026-06-22',

  css: ['~/assets/css/main.css'],

  fonts: {
    families: [
      {
        name: 'Raleway',
        weights: [600, 700, 800],
        styles: ['normal', 'italic'],
      },
      {
        name: 'Source Sans 3',
        weights: [400, 500, 600],
      },
    ],
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: {
        lang: 'fr',
        class: 'dark',
      },
      bodyAttrs: {
        class: 'min-h-screen',
      },
      link: [
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      ],
    },
  },

  site: {
    url: 'https://www.objsport.fr',
    name: 'Objectif Sport',
    description:
      'Coaching bien-être et performance sur site en entreprise ou à domicile. Programmes pour entreprises, clubs sportifs et sportifs.',
    defaultLocale: 'fr',
    // Temporary: block search engines while the site is under construction
    indexable: false,
  },

  runtimeConfig: {
    supabaseServiceRoleKey: '',
    resendApiKey: '',
    mailFrom: '',
    adminEmails: '',
    public: {
      copyrightYear: 2026,
      supabaseUrl: '',
      supabaseAnonKey: '',
    },
  },

  robots: {
    // Keep X-Robots-Tag off routeRules so the sitemap can list URLs while indexable is false.
    header: false,
  },

  sitemap: {
    exclude: ['/admin', '/admin/**'],
    sources: ['/api/__sitemap__/urls'],
  },

  routeRules: {
    // Middleware headers never reach prerendered HTML in production.
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'X-Permitted-Cross-Domain-Policies': 'none',
        'Cross-Origin-Opener-Policy': 'same-origin',
      },
    },
    ...Object.fromEntries(
      prerenderedPaths.map((path) => [path, { prerender: true }]),
    ),
    '/admin/**': { ssr: false },
  },
})
