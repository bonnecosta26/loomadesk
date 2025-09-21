import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  srcDir: "src/",
  future: {
    compatibilityVersion: 4,
  },
  modules: ["@nuxtjs/tailwindcss"],
  css: ["~/styles/tailwind.css"],
  tailwindcss: {
    viewer: false,
  },
  typescript: {
    typeCheck: true,
    strict: true,
  },
  app: {
    head: {
      titleTemplate: "%s | Loomadesk",
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Loomadesk | Virtual assistant & automation support for realtors" }
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png" }
      ]
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: ""
        }
      }
    }
  }
});
