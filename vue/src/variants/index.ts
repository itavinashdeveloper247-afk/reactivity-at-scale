import type { Component } from "vue";
import type { Row } from "../../../shared/data";
import InlineVmodel from "./InlineVmodel.vue";
import RowComponent from "./RowComponent.vue";
import CommitOnChange from "./CommitOnChange.vue";
import Virtualized from "./Virtualized.vue";

export const VARIANTS = [
  "inline-vmodel",
  "row-component",
  "commit-on-change",
  "virtualized",
] as const;
export type Variant = (typeof VARIANTS)[number];

export interface VariantProps {
  initialRows: Row[];
}

/** Partial until every variant is built. */
export const COMPONENTS: Partial<Record<Variant, Component<VariantProps>>> = {
  "inline-vmodel": InlineVmodel,
  "row-component": RowComponent,
  "commit-on-change": CommitOnChange,
  virtualized: Virtualized,
};
