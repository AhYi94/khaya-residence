
import { fileURLToPath } from 'url' // Import the necessary function

export default defineNuxtConfig({
  modules: [
    'nuxt-easy-lightbox'
  ],
  devtools: { enabled: true },
  // Let's add the alias configuration
  alias: {
    '@': fileURLToPath(new URL('./', import.meta.url)),
    '~': fileURLToPath(new URL('./', import.meta.url)),
    'assets': fileURLToPath(new URL('./assets', import.meta.url)),
    'public': fileURLToPath(new URL('./public', import.meta.url))
  },

  css: ['~/assets/css/main.css'], // This will now resolve correctly
  // --- START OF SEO CONFIGURATION ---
  app: {
    head: {
      title: 'Khaya Residences Bangsar | Luxury Urban Living', // Your default title
      titleTemplate: '%s - Khaya Residences Bangsar', // Used for sub-pages, e.g., "Layouts - Khaya Residences"
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      
      // Meta Tags
      meta: [
        { name: 'description', content: 'Discover Khaya Residences, a sanctuary of luxury living nestled between Kuala Lumpur and Bangsar. Explore our crafted living spaces and lifestyle-oriented amenities.' },
        { name: 'keywords', content: 'Khaya Residences, Bangsar, Kuala Lumpur, luxury apartments, new property, urban living' },
        
        // Open Graph (for Facebook, LinkedIn, etc.)
        { property: 'og:title', content: 'Khaya Residences Bangsar | Luxury Urban Living' },
        { property: 'og:description', content: 'Discover a sanctuary of luxury living nestled between Kuala Lumpur and Bangsar. Explore our crafted living spaces and amenities.' },
        { property: 'og:image', content: 'https://www.khayaresidencekl.com/images/main_banner.png' }, // IMPORTANT: Use a full, absolute URL to your main image
        { property: 'og:url', content: 'https://www.khayaresidencekl.com/' }, // IMPORTANT: Use your live domain URL
        { property: 'og:type', content: 'website' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Khaya Residences Bangsar | Luxury Urban Living' },
        { name: 'twitter:description', content: 'Discover a sanctuary of luxury living nestled between Kuala Lumpur and Bangsar. Explore our crafted living spaces and amenities.' },
        { name: 'twitter:image', content: 'https://www.khayaresidencekl.com/images/main_banner.png' }, // IMPORTANT: Use a full, absolute URL
      ],

      // Link Tags
      link: [
        { rel: 'canonical', href: 'https://www.khayaresidencekl.com.com/' }, // IMPORTANT: Use your live domain URL
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=1.0' }, // Make sure you have a favicon.ico in your public/ folder
        // Your existing Bootstrap and Google Fonts links
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&display=swap' },
      ],

      // Script Tags
      script: [
        // Google Analytics: Global Site Tag (gtag.js)
        {
          async: true,
          src: 'https://www.googletagmanager.com/gtag/js?id=G-P9G195N58L',
        },
        {
          innerHTML: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-P9G195N58L');
          `,
        },
        { src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js', body: true },
      ]
    }
  }
  // --- END OF SEO CONFIGURATION ---
})