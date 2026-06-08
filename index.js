const TRUE_VALUES = new Set(['1', 'true', 't', 'yes', 'y', 'on', 'enabled']);
const FALSE_VALUES = new Set(['0', 'false', 'f', 'no', 'n', 'off', 'disabled', '']);

export function toFlag(value, fallback = false) {
  if (value === undefined || value === null) return fallback;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value !== 0;

  const normalized = String(value).trim().toLowerCase();
  if (TRUE_VALUES.has(normalized)) return true;
  if (FALSE_VALUES.has(normalized)) return false;

  return fallback;
}

export function envFlag(name, options = {}) {
  const env = options.env ?? (typeof process !== 'undefined' ? process.env : {});
  const fallback = options.default ?? false;
  const value = env?.[name];

  return toFlag(value, fallback);
}

export default envFlag;
