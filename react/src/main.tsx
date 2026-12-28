import { createRoot } from 'react-dom/client'
import { createRows } from '../../shared/data'
import { readParams } from '../../shared/params'
import { App } from './App'
import { VARIANTS } from './variants'

const container = document.getElementById('root')
if (!container) throw new Error('Missing #root element')

try {
  const { variant, rows } = readParams(window.location.search, VARIANTS, 'baseline')
  // No <StrictMode>: in development it renders components twice, which would
  // double the render counts this project measures.
  createRoot(container).render(<App variant={variant} initialRows={createRows(rows)} />)
} catch (error) {
  container.textContent = error instanceof Error ? error.message : String(error)
}
