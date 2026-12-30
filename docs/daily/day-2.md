# Day 2: The problem and the first fix

## In simple words

- **Worker 1** goes through the whole board for every small change.
- **Worker 2** compares every line quickly, but rewrites only the one that
  changed.

A counter beside them clicks once for every line they go through.

## What was built

- **`shared/renders.ts`** is the counter. Each row adds one to
  `window.__renders` when its render code runs.
- **`Baseline.tsx`** is worker 1: one component holds and draws every row.
- **`MemoRows.tsx`** is worker 2: each row is its own component.

## What happened

One digit typed into a table of 10,000 rows:

| Variant | Rows rendered |
| --- | --- |
| `baseline` | 10,000 |
| `memo-rows` | 1 |

These are render counts checked by hand, not speed measurements.

## Why it works

Three things are needed together:

1. **`memo`** lets React skip a row when its props have not changed.
2. **Unedited rows stay the same object.** Only the edited row is copied.
3. **`useCallback`** keeps the update function the same between renders.
   Without it, every row would see a new prop and render again.

## What I learned

- `row` is one product and `rows` is the whole list. An edit creates one new row
  object, but also a new list.
- A `useCallback` dependency is a value read from outside the function. `qty` is
  passed in as an argument, so it does not belong in the dependency array.
- Rendering one row is not free of cost: React still compares the props of every
  row to find the one that changed.

## Next

[Day 3](day-3.md): two different ways to avoid the work.
