import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.edenslandingmullumbimby.com.au',
  // Keep the old blog address working after you switch over
  redirects: { '/blogdfc60b82': '/blog' },
});
