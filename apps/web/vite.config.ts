import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    // changeOrigin을 끄면 서버가 보는 주소가 브라우저 주소와 같아서 출처 확인을 통과한다
    proxy: { "/api": { target: "http://127.0.0.1:4300", changeOrigin: false } },
  },
  build: { chunkSizeWarningLimit: 1200 },
});
