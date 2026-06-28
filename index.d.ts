export type EnvFlagOptions = {
  /** Custom env object. Defaults to process.env when available. */
  env?: Record<string, string | boolean | number | null | undefined>;
  /** Returned when the variable is missing or unrecognized. Defaults to false. */
  default?: boolean;
  /** Throw on unrecognized values instead of returning the default. */
  strict?: boolean;
};

export function toFlag(value: unknown, fallback?: boolean): boolean;
export function envFlag(name: string, options?: EnvFlagOptions): boolean;
export default envFlag;
