<script setup lang="ts">
import type { Row } from '../../shared/data'
import type { Variant } from './variants'

defineProps<{
  variant: Variant
  initialRows: Row[]
}>()
</script>

<template>
  <main>
    <h1>Vue: {{ variant }}</h1>
    <p>{{ initialRows.length }} rows loaded</p>
    <!-- TODO(day 4): render the editable list for the selected variant -->
  </main>
</template>
