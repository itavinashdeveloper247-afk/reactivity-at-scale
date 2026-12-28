export interface Row {
  id: number
  sku: string
  name: string
  qty: number
}

const COLOURS = ['Red', 'Blue', 'Green', 'Black', 'White', 'Grey', 'Amber'] as const
const ITEMS = ['Mug', 'Lamp', 'Notebook', 'Backpack', 'Bottle'] as const

/**
 * Creates `count` synthetic rows.
 *
 * Every value comes from the row's index, never from Math.random(), so React
 * and Vue always render identical data. It also means createRows(100) equals
 * the first 100 rows of createRows(10_000): growing the list changes only its
 * length, not the content of the rows already in it.
 */
export function createRows(count: number): Row[] {
  return Array.from({ length: count }, (_, index) => {
    const id = index + 1
    const colour = COLOURS[index % COLOURS.length]
    const item = ITEMS[index % ITEMS.length]

    return {
      id,
      sku: `SKU-${String(id).padStart(5, '0')}`,
      name: `${colour} ${item}`,
      qty: ((index * 7) % 50) + 1,
    }
  })
}
