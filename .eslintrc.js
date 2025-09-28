module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: ["./tsconfig.json"],
  },
  plugins: ["@typescript-eslint", "tailwindcss"],
  extends: [
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended",
    "plugin:tailwindcss/recommended",
    "prettier",
  ],
  settings: {
    next: {
      rootDir: ["./"],
    },
    tailwindcss: {
      callees: ["cn"],
    },
  },
  rules: {
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "tailwindcss/no-custom-classname": "off",
  },
};
