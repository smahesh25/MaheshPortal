import next from "eslint-config-next";

/**
 * eslint-config-next v16 ships native flat config, so it is spread directly
 * (no FlatCompat shim — that wrapper breaks on the v16 plugin graph).
 */
const eslintConfig = [
  ...next,
  {
    ignores: [".next/**", "node_modules/**", "_source/**", "public/**"],
  },
];

export default eslintConfig;
