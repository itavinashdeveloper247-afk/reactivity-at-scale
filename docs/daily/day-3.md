# Day 3: Two more fixes

## In simple words

- **Worker 3** waits until you finish writing, then updates the board once.
- **Worker 4** keeps only the lines you can see, and swaps them as you walk
  along.

## What was built

- **`CommitOnChange.tsx`** is worker 3: the list is updated when you leave the
  box or press Enter.
- **`Virtualized.tsx`** is worker 4: only the rows near the visible area are
  drawn.

All four React variants are now in place.

## What happened

In a table of 10,000 rows:

| Variant | Action | Rows rendered |
| --- | --- | --- |
| `commit-on-change` | Type `123` | 0 |
| `commit-on-change` | Press Enter | 10,000 |
| `virtualized` | Type one digit at the top of the list | 25 |
| `virtualized` | Type one digit in the middle of the list | 30 |

These are render counts checked by hand, not speed measurements.

## Why it works

- **`commit-on-change`** uses `defaultValue`, so the browser holds the text while
  you type and React has nothing to update. The cost does not disappear. It moves
  to the moment the edit is saved.
- **`virtualized`** divides the scroll position by the row height to find the
  first visible row. Two empty rows fill the space above and below, so the
  scrollbar behaves as if every row were there.

## Trade-offs

| Variant | What you give up |
| --- | --- |
| `commit-on-change` | The list does not know the new value until the edit is saved |
| `virtualized` | Rows need a fixed height, the browser's search cannot find rows that are not drawn, and an input loses focus when it is scrolled far away |

## What I learned

React's `onChange` runs on every keystroke. The browser's own `change` event
waits until the edit is finished, and Vue's `@change` uses that browser event.

## Next

Day 4: build the same list in Vue and compare how it tracks changes.
