import type { ComponentType } from "react";
import type { Row } from "../../../shared/data";
import { Baseline } from "./Baseline";
import { MemoRows } from "./MemoRows";

export const VARIANTS = [
  "baseline",
  "memo-rows",
  "commit-on-change",
  "virtualized",
] as const;
export type Variant = (typeof VARIANTS)[number];

export interface VariantProps {
  initialRows: Row[];
}

/** Partial until every variant is built. */
export const COMPONENTS: Partial<Record<Variant, ComponentType<VariantProps>>> =
  {
    baseline: Baseline,
    "memo-rows": MemoRows,
  };
