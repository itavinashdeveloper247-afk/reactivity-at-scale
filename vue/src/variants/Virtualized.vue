<script setup lang="ts">
import { computed, ref } from 'vue'
import { countRender } from '../../../shared/renders'
import type { VariantProps } from './index'

const ROW_HEIGHT = 32
const VIEWPORT_HEIGHT = 600
const OVERSCAN = 5 // extra rows above and below, so fast scrolling shows fewer gaps
const VISIBLE_COUNT = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 1

const props = defineProps<VariantProps>()
const rows = ref(props.initialRows.map((row) => ({ ...row })))
const firstVisible = ref(0)

const start = computed(() => Math.max(0, firstVisible.value - OVERSCAN))
const end = computed(() =>
  Math.min(rows.value.length, firstVisible.value + VISIBLE_COUNT + OVERSCAN),
)
const visibleRows = computed(() => rows.value.slice(start.value, end.value))

function onScroll(event: Event) {
  firstVisible.value = Math.floor((event.currentTarget as HTMLElement).scrollTop / ROW_HEIGHT)
}
</script>

<template>
  <div :style="{ height: `${VIEWPORT_HEIGHT}px`, overflowY: 'auto' }" @scroll="onScroll">
    <table style="border-collapse: collapse">
      <thead>
        <tr>
          <th>SKU</th>
          <th>Name</th>
          <th>Qty</th>
        </tr>
      </thead>
      <tbody>
        <tr aria-hidden="true" :style="{ height: `${start * ROW_HEIGHT}px` }"></tr>
        <tr v-for="row in visibleRows" :key="row.id" :style="{ height: `${ROW_HEIGHT}px` }">
          <td>{{ countRender() }}{{ row.sku }}</td>
          <td>{{ row.name }}</td>
          <td>
            <input v-model="row.qty" type="number" :aria-label="`Quantity for ${row.sku}`" />
          </td>
        </tr>
        <tr aria-hidden="true" :style="{ height: `${(rows.length - end) * ROW_HEIGHT}px` }"></tr>
      </tbody>
    </table>
  </div>
</template>