import {defineConfig} from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
        strictPort: true,
        proxy: {"/museum": "http://127.0.0.1:8090"}
    },
    preview: {port: 3000, strictPort: true},
    build: {outDir: "build"},
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: "./src/setupTests.ts",
        include: ["src/**/*.test.{ts,tsx}"],
        restoreMocks: true
    }
});
