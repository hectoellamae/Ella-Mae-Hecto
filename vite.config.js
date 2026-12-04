import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
const pages = ['about','services','work','resume','contact','thank-you'];
export default defineConfig({
  base: '/Ella-Mae-Hecto/',
  plugins: [react()],
  build: {rollupOptions: {input: ['index.html', ...pages.map(page => page + '/index.html')]}}
});
