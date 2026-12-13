import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 相对 base：dist 可直接双击打开，也能放到任意子目录的静态托管上
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          antd: ['antd', '@ant-design/icons'],
        },
      },
    },
  },
});
