import { COMPONENTS, type Variant, type VariantProps } from './variants'

interface AppProps extends VariantProps {
  variant: Variant
}

export function App({ variant, initialRows }: AppProps) {
  const List = COMPONENTS[variant]

  return (
    <main>
      <h1>React: {variant}</h1>
      {List ? <List initialRows={initialRows} /> : <p>This variant is not built yet.</p>}
    </main>
  )
}
