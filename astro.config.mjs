import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://bk.sman17makassar.sch.id',
  integrations: [tailwind()],
});
