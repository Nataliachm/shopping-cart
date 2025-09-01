// eslint.config.mjs or eslint.config.js
import eslintPluginReact from "eslint-plugin-react";
import eslintPluginReactHooks from "eslint-plugin-react-hooks";
import eslintPluginJsxA11y from "eslint-plugin-jsx-a11y";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";

export default [
  // Base ESLint recommended rules
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx}"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        ...globals.browser,
        ...globals.node
      }
    },
    rules: {
      "comma-dangle": ["error", "never"],
      "no-undef": "error"
    }
  },

  // React-specific rules
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx}"],
    plugins: {
      react: eslintPluginReact,
      "react-hooks": eslintPluginReactHooks,
      "jsx-a11y": eslintPluginJsxA11y
    },
    rules: {
      ...eslintPluginReact.configs.recommended.rules,
      ...eslintPluginReactHooks.configs.recommended.rules,
      ...eslintPluginJsxA11y.configs.recommended.rules,
      // Further React-specific rules or overrides
      "react/react-in-jsx-scope": "off", // For React 17+ where JSX transform handles imports
      "react/prop-types": "off" // If using TypeScript for type checking
    },
    settings: {
      react: {
        version: "detect" // Automatically detect React version
      }
    }
  },

  // Prettier integration (if using Prettier)
  eslintPluginPrettierRecommended

  // Optional: TypeScript rules (if using TypeScript)
  // {
  //   files: ['**/*.{ts,tsx}'],
  //   plugins: {
  //     '@typescript-eslint': eslintPluginTypeScript,
  //   },
  //   languageOptions: {
  //     parser: typescriptParser,
  //     parserOptions: {
  //       project: './tsconfig.json',
  //     },
  //   },
  //   rules: {
  //     ...eslintPluginTypeScript.configs.recommended.rules,
  //     ...eslintPluginTypeScript.configs['stylistic-type-checked'].rules,
  //     // TypeScript-specific rules or overrides
  //   },
  // },
];
