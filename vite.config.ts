import fs from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { routes } from "./src/data/routes.ts"

/** Writes one HTML file per page, so direct links work on static hosting and each page has its own title */
function pageFiles(): Plugin {
  let outDir = "dist"
  return {
    name: "page-files",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8")
      const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;")
      const page = (title: string, description: string) =>
        html
          .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(description))
      for (const route of routes) {
        if (route.path === "/") continue
        const dir = path.join(outDir, route.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, "index.html"), page(route.title, route.description))
      }
      fs.writeFileSync(path.join(outDir, "404.html"), page("Page not found | Air Kota Practice", ""))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageFiles()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
})
