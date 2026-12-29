import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  build: { assets: 'assets' },
  i18n: {
    locales: ['en', 'ru'],
    defaultLocale: 'en',
  },
});
