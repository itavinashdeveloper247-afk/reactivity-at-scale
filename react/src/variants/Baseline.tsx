import { useState } from "react";
import type { VariantProps } from "./index";
import { countRender } from "../../../shared/renders";

export function Baseline({ initialRows }: VariantProps) {
  // TODO: hold the rows in state and render an editable quantity for each one.
  const [rows, setRows] = useState(initialRows);

  function updateQty(id: number, qty: number) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, qty } : row)),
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
                  value={row.qty}
                  onChange={(event) =>
                    updateQty(row.id, Number(event.target.value))
                  }
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
