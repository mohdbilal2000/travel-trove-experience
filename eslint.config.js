import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

// `npm run lint`. Type errors are the typecheck's job; this catches what the compiler does not:
// misuse of React hooks and the plain-JavaScript mistakes in eslint's recommended set.
export default tseslint.config(
  { ignores: [".next/**", "node_modules/**", "public/**", "next-env.d.ts"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": "off",
      // Older files use `any`, empty prop interfaces (the ui/ components) and one require() in the
      // Tailwind config. None of these is a defect, so they do not fail the lint.
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  {
    // The Node scripts: blog build, content guard, quotation tools, config files.
    extends: [js.configs.recommended],
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: { ...globals.node },
    },
    rules: { "no-unused-vars": "off" },
  },
  { files: ["**/*.cjs", "server/**/*.js"], languageOptions: { sourceType: "commonjs" } },
);
