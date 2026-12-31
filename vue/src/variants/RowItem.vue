<script lang="ts" setup>
import type { Row } from "../../../shared/data";
import { countRender } from "../../../shared/renders";
defineProps<{ row: Row }>();
const emit = defineEmits<{ qtyChange: [qty: number] }>();

function onInput(event: Event) {
  emit("qtyChange", Number((event.target as HTMLInputElement).value));
}
</script>
<template>
  <tr>
    <td>{{ countRender() }}{{ row.sku }}</td>
    <td>{{ row.name }}</td>
    <td>
      <input
        type="number"
        :value="row.qty"
        :aria-label="`Quantity for ${row.sku}`"
        @input="onInput"
      />
    </td>
  </tr>
</template>
