<script setup lang="ts">
import type { Row } from '../../shared/data'
import { COMPONENTS, type Variant } from './variants'

const props = defineProps<{
  variant: Variant
  initialRows: Row[]
}>()

const List = COMPONENTS[props.variant]
</script>

<template>
  <main>
    <h1>Vue: {{ variant }}</h1>
    <component :is="List" v-if="List" :initial-rows="initialRows" />
    <p v-else>This variant is not built yet.</p>
  </main>
</template>
