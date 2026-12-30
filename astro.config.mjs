import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Al tener dominio, agregar aquí site: 'https://...' para las direcciones canónicas.
export default defineConfig({ integrations: [mdx()], devToolbar: { enabled: false } });
