const core = require("./core/resolver");
const ui5 = require("./ui5/ui5Adapter");

module.exports = {
  ...core,
  ...ui5
};
