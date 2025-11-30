import { config as baseConfig } from "@saas/eslint-config/base";

/**
 * ESLint configuration for the root of the monorepo.
 * This configuration only applies to files in the root directory.
 */
export default [
  ...baseConfig,
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      ".next/**",
      "apps/**",
      "packages/**",
      "config/**",
      "pnpm-lock.yaml",
    ],
  },
];

