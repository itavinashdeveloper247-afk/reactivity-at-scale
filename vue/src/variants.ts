export const VARIANTS = ['inline-vmodel', 'row-component', 'commit-on-change', 'virtualized'] as const
export type Variant = (typeof VARIANTS)[number]
