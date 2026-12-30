import { memo, useCallback, useState } from "react";
import type { Row } from "../../../shared/data";
import { countRender } from "../../../shared/renders";
import type { VariantProps } from "./index";

interface MemoRowProps {
  row: Row;
  onQtyChange: (id: number, qty: number) => void;
}

const MemoRow = memo(function MemoRow({ row, onQtyChange }: MemoRowProps) {
  countRender();
  return (
    <tr>
      <td>{row.sku}</td>
      <td>{row.name}</td>
      <td>
        <input
          type="number"
          aria-label={`Quantity for ${row.sku}`}
          value={row.qty}
          onChange={(event) => onQtyChange(row.id, Number(event.target.value))}
        />
      </td>
    </tr>
  );
});

export function MemoRows({ initialRows }: VariantProps) {
  const [rows, setRows] = useState(initialRows);

  const updateQty = useCallback((id: number, qty: number) => {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, qty } : row)),
    );
  }, []);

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
        {rows.map((row) => (
          <MemoRow key={row.id} row={row} onQtyChange={updateQty} />
        ))}
      </tbody>
    </table>
  );
}
