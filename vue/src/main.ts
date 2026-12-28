import { createApp } from 'vue'
import { createRows } from '../../shared/data'
import { readParams } from '../../shared/params'
import App from './App.vue'
import { VARIANTS } from './variants'

const container = document.getElementById('app')
if (!container) throw new Error('Missing #app element')

try {
  const { variant, rows } = readParams(window.location.search, VARIANTS, 'inline-vmodel')
  createApp(App, { variant, initialRows: createRows(rows) }).mount(container)
} catch (error) {
  container.textContent = error instanceof Error ? error.message : String(error)
}
