/** @type {import("stylelint").Config} */
const config = {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    "selector-id-pattern": "^([a-z][a-z0-9]*)(-[a-z0-9]+)*$",
    "selector-class-pattern": "^([a-z][a-z0-9]*)(-[a-z0-9]+)*$",
    "no-descending-specificity": null
  },
  ignoreFiles: [".next/**", "out/**", "node_modules/**"]
};

export default config;
