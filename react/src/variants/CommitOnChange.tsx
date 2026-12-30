import { useState, type FocusEvent } from "react";
import type { Row } from "../../../shared/data";
import { countRender } from "../../../shared/renders";
import type { VariantProps } from "./index";

export function CommitOnChange({ initialRows }: VariantProps) {
  const [rows, setRows] = useState(initialRows);

  function commitQty(row: Row, event: FocusEvent<HTMLInputElement>) {
    const qty = Number(event.currentTarget.value);
    event.currentTarget.value = String(qty); // an empty box is saved, and shown, as 0
    if (qty === row.qty) return;

    setRows((current) =>
      current.map((r) => (r.id === row.id ? { ...r, qty } : r)),
    );
  }
  return (
    <table>
      <thead>
        <tr>
          <th>SKU</th>
          <th>Name</th>
          <th>Qty</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          countRender();
          return (
            <tr key={row.id}>
              <td>{row.sku}</td>
              <td>{row.name}</td>
              <td>
                <input
                  type="number"
                  aria-label={`Quantity for ${row.sku}`}
                  defaultValue={row.qty}
                  onBlur={(event) => commitQty(row, event)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") event.currentTarget.blur();
                  }}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
