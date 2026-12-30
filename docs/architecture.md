# Architecture

This project is a controlled experiment. Every variant shows the same table with
the same data, and only the way the list is rendered changes. A difference in
speed can then be traced to that one change.

## Overview

```mermaid
flowchart TD
  shared["shared/<br/>rows, URL params, render counter"]
  react["react/<br/>4 variants"]
  vue["vue/<br/>4 variants"]
  bench["bench/<br/>Playwright benchmark"]
  results["results/<br/>raw JSON per run"]
  readme["README<br/>table and charts"]

  shared --> react
  shared --> vue
  react --> bench
  vue --> bench
  bench --> results
  results --> readme
```

| Part | Job | Status |
| --- | --- | --- |
| `shared/` | Gives both apps the same rows, URL rules and render counter | Built |
| `react/` | Shows one React variant at a time | Set up, variants in progress |
| `vue/` | Shows one Vue variant at a time | Set up, variants planned |
| `bench/` | Types into a row and records the input delay | Planned |
| `results/` | Keeps the raw output of every run, never edited by hand | Planned |

## How a page loads

1. The URL names the variant and the size: `?variant=baseline&rows=1000`.
2. `main` checks both values with `readParams()`. An invalid value shows an
   error, so a typo cannot be measured under the wrong variant name.
3. `createRows()` builds the rows in the browser.
4. `App` picks the component for that variant and passes it the rows.
5. The variant keeps the rows in its own state and draws the table.

## Variants

| React | Vue | What it tests |
| --- | --- | --- |
| `baseline` | `inline-vmodel` | One component renders every row |
| `memo-rows` | `row-component` | Each row is a component that can skip rendering |
| `commit-on-change` | `commit-on-change` | The list updates when an edit is finished, not on each keystroke |
| `virtualized` | `virtualized` | Only the rows near the visible area are rendered |

Each variant is a complete table of its own. Some markup is repeated on purpose:
comparing two files shows exactly what a fix changes.

## What is measured

- **Row renders** show why typing is slow. Each row adds one to
  `window.__renders` when its render code runs.
- **Input latency** shows how slow typing feels. The benchmark will read it from
  the browser's Event Timing API, in Chromium with the CPU slowed down 4x.

Both are needed. A variant can render only one row and still be slow, for
example if the framework has to check every row to find the one that changed.

## Design decisions

| Decision | Reason |
| --- | --- |
| No backend or API | Network delays would affect the timings |
| Rows are calculated, not random | Both frameworks get identical data on every run |
| Variant chosen by URL | The benchmark, or a reader, can open any case directly |
| No state management or UI library | They could add re-renders or optimizations of their own |
| No `<StrictMode>` in React | It renders components twice in development, which would double the counts |

## Limits of this design

- The table is simpler than a real product screen, so real pages may be slower.
- A slowed-down desktop CPU is only an approximation of a slower device.
- The benchmark covers Chromium only.
