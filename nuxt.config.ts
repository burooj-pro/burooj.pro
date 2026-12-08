export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  typescript: {
    tsConfig: {
      compilerOptions: {
        // Ensure Node.js types exist for config-time imports (cross-platform).
        types: ['node'],
      },
    },
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://strapi.6d.com.sa',
      siteUrl: 'https://burooj.pro',
      pipedriveFormUrl:
        'https://webforms.pipedrive.com/f/6W8B7uZHws18uQtXpbXhoS7DhXv8sUTQlw9zzy8SYAESjOJ1MNxMfXt9X4ZqryjL2j',
      pipedriveLoaderSrc: 'https://webforms.pipedrive.com/f/loader',
    },
  },
  devServer: {
    port: 3001,
  },
  ssr: false, // Enable static site generation for GitHub Pages
  css: ['~/assets/css/tailwind.css'],
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', '@nuxt/eslint'],
  tailwindcss: {
    exposeConfig: false,
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  i18n: {
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
        file: 'en.json',
        dir: 'ltr',
      },
      {
        code: 'ar',
        iso: 'ar-SA',
        name: 'العربية',
        file: 'ar.json',
        dir: 'rtl',
      },
    ],
    langDir: 'locales',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: false,
    },
    vueI18n: './i18n.config.ts',
  },
  app: {
    baseURL: '/',
    buildAssetsDir: '/_nuxt/',
    head: {
      titleTemplate: '%s · Burooj',
      title: 'Burooj — Design. Manage. Clean.',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Burooj delivers integrated construction, property management, and drone-powered cleaning solutions across Saudi Arabia.',
        },
        { name: 'theme-color', content: '#050915' },
        {
          'http-equiv': 'Content-Security-Policy',
          content: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' https://webforms.pipedrive.com https://analytics.tiktok.com",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob: https: http://localhost:1337 https://strapi.6d.com.sa",
            "font-src 'self'",
            "media-src 'self'",
            "frame-src https://webforms.pipedrive.com",
            "connect-src 'self' https://*.pipedrive.com http://localhost:1337 https://strapi.6d.com.sa https://analytics.tiktok.com https://*.tiktok.com https://*.tiktokw.us",
          ].join('; '),
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/favicon.ico' },
        // Preload LCP: hero video (or fallback image) for faster First Contentful Paint / LCP
        { rel: 'preload', as: 'image', href: '/images/hero-image.webp', fetchpriority: 'high' },
        // Preconnect to Pipedrive CDN to reduce DNS + TCP delay on contact page
        { rel: 'preconnect', href: 'https://webforms.pipedrive.com' },
      ],
      script: [
        // Synchronously set dir/lang before first paint to avoid RTL FOUC on Arabic routes
        {
          innerHTML:
            '(function(){var p=window.location.pathname;if(p.includes(\'/ar/\')||p.endsWith(\'/ar\')){document.documentElement.setAttribute(\'dir\',\'rtl\');document.documentElement.setAttribute(\'lang\',\'ar\');}})();',
          type: 'text/javascript',
        },
        // TikTok Pixel base code
        {
          innerHTML: `!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};


  ttq.load('DCBU4B3C77U9DAP3USUG');
  ttq.page();
}(window, document, 'ttq');`,
          type: 'text/javascript',
        },
        // schema.org LocalBusiness + Organization structured data
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://burooj.pro/#organization',
                name: 'Burooj',
                url: 'https://burooj.pro',
                logo: 'https://burooj.pro/favicon.ico',
                sameAs: [
                  'https://www.instagram.com/buroojsa',
                  'https://x.com/buroojsa',
                ],
                contactPoint: {
                  '@type': 'ContactPoint',
                  telephone: '+966-59-333-3403',
                  contactType: 'customer service',
                  areaServed: 'SA',
                  availableLanguage: ['Arabic', 'English'],
                },
              },
              {
                '@type': 'LocalBusiness',
                '@id': 'https://burooj.pro/#localbusiness',
                name: 'Burooj',
                description:
                  'Burooj delivers integrated construction, property management, and drone-powered cleaning solutions across Saudi Arabia.',
                url: 'https://burooj.pro',
                telephone: '+966-59-333-3403',
                address: {
                  '@type': 'PostalAddress',
                  addressCountry: 'SA',
                  addressRegion: 'Eastern Province',
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: '26.4207',
                  longitude: '50.0888',
                },
                priceRange: '$$',
                hasMap: 'https://maps.google.com/?q=Al+Khobar,+Saudi+Arabia',
              },
            ],
          }),
        },
      ],
    },
  },
  vite: {
    build: {
      commonjsOptions: {
        transformMixedEsModules: true,
      },
    },
    resolve: {
      dedupe: ['vue', 'vue-i18n', 'gsap'],
      alias: {
        // Cross-platform file URL -> path without Node typings.
        // Windows URL.pathname includes a leading slash before the drive letter (e.g. /C:/...).
        '#app-manifest': decodeURIComponent(
          new URL('./app-manifest.stub.ts', import.meta.url).pathname.replace(/^\/([A-Za-z]:\/)/, '$1'),
        ),
      },
    },
  },
})