import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// 맨 위 폴더의 .env에서 앱의 주소를 읽는다. /code, code/ 처럼 적어도 /code/ 로 맞춘다
const root = new URL("../..", import.meta.url);
const base = (mode: string) => `/${loadEnv(mode, fileURLToPath(root), "BASE_PATH").BASE_PATH ?? ""}/`.replace(/\/+/g, "/");

export default defineConfig(({ mode }) => ({
  base: base(mode),
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    // changeOrigin을 끄면 서버가 보는 주소가 브라우저 주소와 같아서 출처 확인을 통과한다
    // 서버는 /api로 받으므로 앞에 붙은 주소는 떼고 넘긴다
    proxy: {
      [`${base(mode)}api`]: { target: "http://127.0.0.1:4300", changeOrigin: false, rewrite: (url) => url.slice(base(mode).length - 1) },
    },
  },
  build: { chunkSizeWarningLimit: 1200 },
}));
