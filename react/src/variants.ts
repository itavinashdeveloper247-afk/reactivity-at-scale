export const VARIANTS = ['baseline', 'memo-rows', 'commit-on-change', 'virtualized'] as const
export type Variant = (typeof VARIANTS)[number]
