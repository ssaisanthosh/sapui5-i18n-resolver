const I18N_PATTERN_START = "{i18n>";
const I18N_PATTERN_END = "}";

function resolveI18nPlaceholders(data, i18nLookup) {
  if (!data || typeof data !== "object") {
    return data;
  }

  const stack = [data];

  while (stack.length) {
    const current = stack.pop();

    if (Array.isArray(current)) {
      for (let i = 0; i < current.length; i++) {
        const value = current[i];

        if (typeof value === "string") {
          current[i] = resolveString(value, i18nLookup);
        } else if (value && typeof value === "object") {
          stack.push(value);
        }
      }
    } else {
      for (const key in current) {
        const value = current[key];

        if (typeof value === "string") {
          current[key] = resolveString(value, i18nLookup);
        } else if (value && typeof value === "object") {
          stack.push(value);
        }
      }
    }
  }

  return data;
}

function resolveString(value, i18nLookup) {
  if (
    value.startsWith(I18N_PATTERN_START) &&
    value.endsWith(I18N_PATTERN_END)
  ) {
    const key = value.slice(6, -1);
    return i18nLookup(key) ?? value;
  }
  return value;
}

module.exports = {
  resolveI18nPlaceholders
};
