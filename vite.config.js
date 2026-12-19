import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite genera la carpeta "dist" que Vercel publica (Output Directory: dist).
export default defineConfig({
  plugins: [react()],
});
