import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // Your site address (used for SEO, RSS and sitemap). Change it if you add a custom domain.
    url: "https://zakir289.github.io/",
    title: "Zakir Elahi",
    description:
      "Zakir Elahi — Full Stack & AI Engineer in Bengaluru. 12+ years building enterprise banking platforms, micro-frontends and production RAG / LLM systems.",
    author: "Zakir Elahi",
    profile: "https://www.linkedin.com/in/zakirelahi",
    lang: "en",
    timezone: "Asia/Kolkata",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 3,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/Zakir289" },
    { name: "linkedin", url: "https://www.linkedin.com/in/zakirelahi" },
    { name: "mail", url: "mailto:zakir.elahi1729@gmail.com" },
  ],
  shareLinks: [
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
