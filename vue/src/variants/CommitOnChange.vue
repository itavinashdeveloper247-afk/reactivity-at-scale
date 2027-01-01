<script setup lang="ts">
import { ref } from "vue";
import type { Row } from "../../../shared/data";
import { countRender } from "../../../shared/renders";
import type { VariantProps } from "./index";

const props = defineProps<VariantProps>();
const rows = ref(props.initialRows.map((row) => ({ ...row })));

function commitQty(row: Row, event: Event) {
  const input = event.target as HTMLInputElement;
  const qty = Number(input.value);
  input.value = String(qty); // an empty box is saved, and shown, as 0
  row.qty = qty;
}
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
      <tr v-for="row in rows" :key="row.id">
        <td>{{ countRender }} {{ row.sku }}</td>
        <td>{{ row.name }}</td>
        <td>
          <input
            type="number"
            :value="row.qty"
            :aria-label="`Quantity for ${row.sku}`"
            @change="commitQty(row, $event)"
          />
        </td>
      </tr>
    </tbody>
  </table>
</template>
