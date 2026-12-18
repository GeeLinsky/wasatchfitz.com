import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import jsxA11y from "eslint-plugin-jsx-a11y"
import tseslint from "typescript-eslint"
import { globalIgnores } from "eslint/config"

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  // Accessibility checks for the site's own pages and components. The shadcn/ui primitives and the
  // component showcase demo are left out so their generic patterns do not drown out real issues.
  {
    ...jsxA11y.flatConfigs.recommended,
    files: ["**/*.{ts,tsx}"],
    ignores: ["src/components/ui/**", "src/components/component-showcase/**"],
  },
  // shadcn/ui files export variant helpers next to components, and the context file exports its hook next to
  // its provider. That is intentional, so the dev-only fast-refresh rule is off for them.
  {
    files: ["src/components/ui/**", "src/context/**"],
    rules: { "react-refresh/only-export-components": "off" },
  },
])
