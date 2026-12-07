import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: '[https://suarakita.bedzannn.my.id](https://suarakita.bedzannn.my.id)',
  integrations: [tailwind()],
});
