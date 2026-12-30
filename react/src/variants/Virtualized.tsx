import { useState } from "react";
import { countRender } from "../../../shared/renders";
import type { VariantProps } from "./index";

const ROW_HEIGHT = 32;
const VIEWPORT_HEIGHT = 600;
const OVERSCAN = 5; // extra rows above and below, so fast scrolling shows fewer gaps
const VISIBLE_COUNT = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 1;

export function Virtualized({ initialRows }: VariantProps) {
  const [rows, setRows] = useState(initialRows);
  const [firstVisible, setFirstVisible] = useState(0);

  const start = Math.max(0, firstVisible - OVERSCAN);
  const end = Math.min(rows.length, firstVisible + VISIBLE_COUNT + OVERSCAN);

  function updateQty(id: number, qty: number) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, qty } : row)),
    );
  }

  return (
    <div
      style={{ height: VIEWPORT_HEIGHT, overflowY: "auto" }}
      onScroll={(event) =>
        setFirstVisible(Math.floor(event.currentTarget.scrollTop / ROW_HEIGHT))
      }
    >
      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Qty</th>
          </tr>
        </thead>
        <tbody>
          <tr aria-hidden="true" style={{ height: start * ROW_HEIGHT }} />
          {rows.slice(start, end).map((row) => {
            countRender();
            return (
              <tr key={row.id} style={{ height: ROW_HEIGHT }}>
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
          <tr
            aria-hidden="true"
            style={{ height: (rows.length - end) * ROW_HEIGHT }}
          />
        </tbody>
      </table>
    </div>
  );
}
