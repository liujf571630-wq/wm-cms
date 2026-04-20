export type ShallowLocalizedRecord = Record<string, unknown>;

// Intentionally shallow: nested locale payloads replace the whole subtree.
export function resolveLocalizedContent<T extends ShallowLocalizedRecord>(
  base: T,
  overrides: Partial<T>
) {
  return { ...base, ...overrides };
}
