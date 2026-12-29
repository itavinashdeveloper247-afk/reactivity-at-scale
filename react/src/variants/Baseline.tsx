import type { VariantProps } from './index'

export function Baseline({ initialRows }: VariantProps) {
  // TODO: hold the rows in state and render an editable quantity for each one.
  return <p>{initialRows.length} rows loaded</p>
}
