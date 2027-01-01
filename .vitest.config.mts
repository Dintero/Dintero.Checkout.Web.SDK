import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        silent: "passed-only",
        browser: {
            provider: playwright({
                launchOptions: {
                    // Use the browser from "make browser" unless CHROME_BIN is set
                    ...(process.env.CHROME_BIN
                        ? { executablePath: process.env.CHROME_BIN }
                        : { channel: "chromium" }),
                    args: ["--no-sandbox", "--disable-dev-shm-usage"],
                },
            }),
            enabled: true,
            headless: true,
            instances: [{ browser: "chromium" }],
        },
    },
});
