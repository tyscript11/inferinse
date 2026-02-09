const ts_eslint = require("@typescript-eslint/eslint-plugin");
const ts_parser = require("@typescript-eslint/parser");
const prettier_config = require("eslint-config-prettier");

module.exports = [
  {
    ignores: ["dist/**", "node_modules/**"],
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: ts_parser,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: "script",
      },
    },
    plugins: {
      "@typescript-eslint": ts_eslint,
    },
    rules: {
      ...ts_eslint.configs.recommended.rules,
      "no-console": "off",
    },
  },
  prettier_config,
];
