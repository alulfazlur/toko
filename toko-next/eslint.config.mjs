import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/gql/**",
  ]),
  // Features must not import other features or app/
  {
    files: ["src/features/**"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [
          {
            group: ["@/features/**"],
            message: "Features must not import other features. Move shared code to lib/ or components/.",
          },
          {
            group: ["@/app/**"],
            message: "Features must not import from app/.",
          },
        ],
      }],
    },
  },
  // Shared components must not know about features
  {
    files: ["src/components/**"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [
          {
            group: ["@/features/**", "@/app/**"],
            message: "components/ may only import from lib/ and i18n/.",
          },
        ],
      }],
    },
  },

  // lib/ holds utilities with no business logic
  {
    files: ["src/lib/**"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [
          {
            group: ["@/features/**", "@/components/**", "@/app/**"],
            message: "lib/ must not depend on features/, components/, or app/.",
          },
        ],
      }],
    },
  },
]);

export default eslintConfig;
