<script setup lang="ts">
import { ref } from "vue";
import RowItem from "./RowItem.vue";
import type { VariantProps } from "./index";

const props = defineProps<VariantProps>();
const rows = ref(props.initialRows.map((row) => ({ ...row })));
</script>
<template>
  <table>
    <thead>
      <tr>
        <th>SKU</th>
        <th>Name</th>
        <th>Qty</th>
      </tr>
    </thead>
    <tbody>
      <RowItem
        v-for="row in rows"
        :key="row.id"
        :row="row"
        @qty-change="row.qty = $event"
      />
    </tbody>
  </table>
</template>
