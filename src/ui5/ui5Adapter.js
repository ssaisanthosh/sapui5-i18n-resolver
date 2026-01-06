const { resolveI18nPlaceholders } = require("../core/resolver");

function resolveUsingUI5Models(appDataModel, i18nModel) {
  if (!appDataModel || !i18nModel) {
    throw new Error("Both appDataModel and i18nModel are required");
  }

  const resourceBundle = i18nModel.getResourceBundle();
  const data = appDataModel.getData();

  resolveI18nPlaceholders(data, function (key) {
    return resourceBundle.getText(key, null, true);
  });

  appDataModel.refresh(true);
}

module.exports = {
  resolveUsingUI5Models
};
