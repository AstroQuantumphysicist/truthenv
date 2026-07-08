'use strict';

const TRUE_VALUES = new Set(['1', 'true', 't', 'yes', 'y', 'on', 'enabled', 'enable', 'active', 'ok']);
const FALSE_VALUES = new Set(['0', 'false', 'f', 'no', 'n', 'off', 'disabled', 'disable', 'inactive', 'nope', '']);

function toFlag(value, fallback = false) {
  if (value === undefined || value === null) return fallback;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') {
    if (Number.isNaN(value)) return fallback;
    return value !== 0;
  }

  const normalized = String(value).trim().toLowerCase();
  if (TRUE_VALUES.has(normalized)) return true;
  if (FALSE_VALUES.has(normalized)) return false;

  return fallback;
}

function envFlag(name, options = {}) {
  const env = options.env ?? (typeof process !== 'undefined' ? process.env : {});
  const fallback = options.default ?? false;
  const value = env?.[name];

  if (options.strict && value !== undefined && value !== null) {
    const normalized = String(value).trim().toLowerCase();
    if (!TRUE_VALUES.has(normalized) && !FALSE_VALUES.has(normalized)) {
      throw new TypeError(
        `Invalid boolean env flag ${name}=${JSON.stringify(value)}. ` +
          'Use true/false, 1/0, yes/no, on/off, or enabled/disabled.'
      );
    }
  }

  return toFlag(value, fallback);
}

module.exports = envFlag;
module.exports.envFlag = envFlag;
module.exports.toFlag = toFlag;
module.exports.default = envFlag;
