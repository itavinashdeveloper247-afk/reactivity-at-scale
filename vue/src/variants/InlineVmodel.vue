<script setup lang="ts">
import { ref } from "vue";
import { countRender } from "../../../shared/renders";
import type { VariantProps } from "./index";

const props = defineProps<VariantProps>();

// Copy each row, because v-model changes the row objects directly.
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
      <tr v-for="row in rows" :key="row.id">
        <!-- countRender() returns nothing, so it adds no visible text -->
        <td>{{ countRender() }}{{ row.sku }}</td>
        <td>{{ row.name }}</td>
        <td>
          <input
            v-model="row.qty"
            type="number"
            :aria-label="`Quantity for ${row.sku}`"
          />
        </td>
      </tr>
    </tbody>
  </table>
</template>
