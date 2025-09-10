 // .eslintrc.cjs
module.exports = {
    root: true,
    parserOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      ecmaFeatures: {
        jsx: true,
      },
    },
    env: {
      browser: true,
      es2022: true,
      node: true,
    },
    plugins: ["react", "react-hooks", "react-refresh"],
    extends: [
      "eslint:recommended",
      "plugin:react/recommended",
      "plugin:react-hooks/recommended",
    ],
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      // regras opcionais — edite como preferir
      "react/prop-types": "off", // desativa prop-types se você estiver usando TypeScript
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    },
  };
  