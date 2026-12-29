import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";

function productionCspPlugin(authDomain?: string): Plugin {
  return {
    name: "ffta2-production-csp",
    apply: "build",
    transformIndexHtml(html) {
      const rawAuthDomain = (authDomain ?? "").trim();
      const safeAuthHost =
        rawAuthDomain &&
        !/^replace-me(?:\.|$)/i.test(rawAuthDomain) &&
        /^[a-z0-9.-]+$/i.test(rawAuthDomain)
          ? `https://${rawAuthDomain}`
          : "https://ff-guides.firebaseapp.com";
      const csp = [
        "default-src 'self'",
        "script-src 'self' https://apis.google.com",
        "style-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com ${safeAuthHost}`,
        `frame-src 'self' ${safeAuthHost} https://accounts.google.com`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join("; ");

      return html.replace(
        "<!-- __PRODUCTION_CSP__ -->",
        `<meta http-equiv="Content-Security-Policy" content="${csp}" />`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const authDomain =
    env.VITE_FIREBASE_AUTH_DOMAIN || process.env.VITE_FIREBASE_AUTH_DOMAIN;

  return {
    plugins: [react(), productionCspPlugin(authDomain)],
    base: "/FFTA2-Guide/",
    build: {
      outDir: "dist",
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/firebase") || id.includes("node_modules/@firebase")) {
              return "firebase-vendor";
            }
            if (id.includes("node_modules/react") || id.includes("node_modules/lucide-react")) {
              return "react-vendor";
            }
            if (id.includes("/src/data/missions/")) {
              return "missions-data";
            }
            if (
              id.includes("/src/data/equipment/") ||
              id.includes("/src/data/abilities/") ||
              id.includes("/src/data/bazaarRecipes") ||
              id.includes("/src/data/jobReferenceDetails") ||
              id.includes("/src/data/bestiary/") ||
              id.includes("/src/data/referenceEncyclopedia") ||
              id.includes("/src/data/consumables") ||
              id.includes("/src/data/lootCatalog") ||
              id.includes("/src/data/missionLootRewardIndex")
            ) {
              return "encyclopedia-data";
            }
            return undefined;
          },
        },
      },
    },
  };
});
