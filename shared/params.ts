export const DEFAULT_ROWS = 1_000
export const MAX_ROWS = 10_000

export interface Params<V extends string> {
  variant: V
  rows: number
}

/**
 * Reads ?variant=<name>&rows=<n>. A missing value uses the default, but an
 * invalid one throws: if a typo silently fell back to the default variant, the
 * benchmark would record results under the wrong name.
 */
export function readParams<V extends string>(
  search: string,
  variants: readonly V[],
  defaultVariant: V,
): Params<V> {
  const query = new URLSearchParams(search)

  const rawVariant = query.get('variant') ?? defaultVariant
  const variant = variants.find((name) => name === rawVariant)
  if (variant === undefined) {
    throw new Error(`Unknown variant "${rawVariant}". Use one of: ${variants.join(', ')}`)
  }

  const rawRows = query.get('rows') ?? String(DEFAULT_ROWS)
  const rows = Number(rawRows)
  if (!/^\d+$/.test(rawRows) || rows < 1 || rows > MAX_ROWS) {
    throw new Error(`Invalid rows "${rawRows}". Use a whole number from 1 to ${MAX_ROWS}`)
  }

  return { variant, rows }
}
