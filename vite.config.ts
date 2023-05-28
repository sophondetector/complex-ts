import { defineConfig } from "./node_modules/vitest/config.d.ts";

export default defineConfig({
    test: {
        globals: true,
        environment: "node",
        include: ["test/**/*.test.ts"],
    },
});
