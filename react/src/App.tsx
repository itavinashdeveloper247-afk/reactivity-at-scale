import type { Row } from '../../shared/data'
import type { Variant } from './variants'

interface AppProps {
  variant: Variant
  initialRows: Row[]
}

export function App({ variant, initialRows }: AppProps) {
  return (
    <main>
      <h1>React: {variant}</h1>
      <p>{initialRows.length} rows loaded</p>
      {/* TODO(day 2): render the editable list for the selected variant */}
    </main>
  )
}
