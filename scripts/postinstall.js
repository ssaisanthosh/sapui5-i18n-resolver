const path = require("path");
const fs = require("fs-extra");

const SOURCE_DIR = path.resolve(__dirname, "../dist");
const TARGET_DIR = path.resolve(__dirname, "./webapp/libs/sapui5-i18n-json-resolver");

(async function postInstall() {
  try {
    // 1. Check source exists
    if (!(await fs.pathExists(SOURCE_DIR))) {
      console.warn("[postinstall] Source folder not found. Skipping copy.");
      return;
    }

    // 2. Create target folder if not exists
    await fs.ensureDir(TARGET_DIR);

    // 3. Copy files
    await fs.copy(SOURCE_DIR, TARGET_DIR, {
      overwrite: true,
      errorOnExist: false
    });

    console.log("[postinstall] Files copied successfully.");
  } catch (error) {
    console.error("[postinstall] Failed:", error);
    process.exit(1);
  }
})();
