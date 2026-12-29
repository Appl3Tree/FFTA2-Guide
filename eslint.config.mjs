import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
    { ignores: ["**/dist/", "**/node_modules/", "audit/", "scripts/"] },
    {
        files: ["**/*.{ts,tsx}"],
        extends: [js.configs.recommended, ...tseslint.configs.recommended],
        languageOptions: { globals: globals.browser },
        plugins: { "react-hooks": reactHooks, "react-refresh": reactRefresh },
        rules: {
            ...reactHooks.configs.recommended.rules,
            "no-empty": ["error", { allowEmptyCatch: true }],
            "react-refresh/only-export-components": ["error", {
                allowConstantExport: true,
                allowExportNames: ["useProgress", "useCheckedProgress", "useGuidePreference", "useChecklistPreferences", "useCompanion", "initTheme"],
            }],
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unused-vars": ["error", {
                argsIgnorePattern: "^_",
                varsIgnorePattern: "^_",
            }],
        },
    },
    { files: ["vite.config.ts"], languageOptions: { globals: globals.node } },
);
