# reactivity-at-scale

Why do editable lists of 1,000-10,000 rows lag while typing in React and Vue,
and which fixes work?

## Problem

Picture a table where every row has a quantity input. With 100 rows, typing
feels instant. With thousands, each keystroke can take long enough that
characters appear late.

The browser is not slow at updating one input. The cost comes from how much
work the framework does per keystroke. If the list's state lives in one parent
component, changing a single quantity can make the framework re-run the render
code for every row, only to find that one row changed. That work grows with the
length of the list, even though the edit does not.

This project builds the same list in React and Vue, applies one fix at a time,
and measures both row renders and input latency. All data is synthetic.

| React variant | Vue variant | What it changes |
| --- | --- | --- |
| `baseline` | `inline-vmodel` | Nothing: all rows render in one parent |
| `memo-rows` | `row-component` | Each row is a component that can skip rendering |
| `commit-on-change` | `commit-on-change` | List state updates when the edit is committed, not on each keystroke |
| `virtualized` | `virtualized` | Only the rows near the viewport are rendered |

## Hypothesis

Written before any benchmark was run.

1. **Baseline:** row renders per keystroke equal the number of rows in both
   frameworks, so latency grows with list length.
2. **Row components:** only the edited row renders again, but latency still
   grows with list length, because the parent must still check every row to
   decide which ones to skip.
3. **Commit on change:** typing causes no list renders, so keystroke latency
   stays nearly flat. The cost moves to the moment the edit is committed.
4. **Virtualized:** renders per keystroke depend on the number of visible rows,
   not the total, so latency stays nearly flat. This is also the only variant
   that should make the initial render cheaper.
# reactivity-at-scale
