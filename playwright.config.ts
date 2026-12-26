import {defineConfig} from "@playwright/test";

const baseURL = "http://127.0.0.1:3191";

export default defineConfig({
    testDir: "./e2e",
    workers: 1,
    use: {
        baseURL,
        browserName: "chromium",
        launchOptions: {executablePath: process.env.CHROMIUM_PATH}
    },
    projects: [
        {name: "desktop", use: {viewport: {width: 1440, height: 900}}},
        {name: "mobile", use: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}}
    ],
    webServer: {
        command: "vite build --outDir .e2e-build && vite preview --bypass-lock --outDir .e2e-build --host 127.0.0.1 --port 3191",
        url: baseURL,
        env: {VITE_API_URL: "/museum"}
    }
});
