import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import terser from "@rollup/plugin-terser";

export default {
  input: "src/index.js",
  output: [
    {
      file: "dist/sapui5-i18n-resolver.js",
      format: "umd",
      name: "SapUi5I18nResolver"
    },
    {
      file: "dist/sapui5-i18n-resolver.min.js",
      format: "umd",
      name: "SapUi5I18nResolver",
      plugins: [terser()]
    }
  ],
  plugins: [resolve(), commonjs()]
};
