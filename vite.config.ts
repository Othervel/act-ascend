import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

// Never set ssr.external or resolve.external: the Cloudflare Worker has no runtime module
// resolution. Never add compression: Cloudflare already compresses at the edge.
export default defineConfig({
  server: { port: 8080 },
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // src/server.ts wraps the SSR handler with our error page.
      server: { entry: "server" },
      importProtection: { behavior: "error", client: { files: ["**/server/**"], specifiers: ["server-only"] } },
    }),
    nitro({
      preset: "cloudflare-module",
      cloudflare: { nodeCompat: true, deployConfig: true },
      experimental: { tasks: true },
      tasks: { reminders: { handler: fileURLToPath(new URL("./src/lib/reminders-task.ts", import.meta.url)) } },
      scheduledTasks: { "0 22 * * *": "reminders" }, // UTC: late afternoon in the eastern US, early afternoon in the west
    }),
    viteReact(),
  ],
});
