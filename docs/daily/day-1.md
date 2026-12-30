# Day 1: Setting up the experiment

## In simple words

Before comparing workers, everyone needs the same notice board and the same list
of products. Day 1 prepared the board, the product list and the rules.

## What was built

- **`shared/data.ts`** creates the products. The same number of rows always
  gives exactly the same data.
- **`shared/params.ts`** reads the variant and the number of rows from the URL.
- **`react/` and `vue/`** are two small apps that use the shared files.
- **`README.md`** states the problem and a prediction, written before measuring.

## Why it was done this way

- **No random data.** React and Vue must draw the same rows, or a difference in
  speed could come from the data.
- **A wrong URL shows an error.** If a typo quietly opened another variant,
  results could be saved under the wrong name.
- **No `<StrictMode>` in React.** It renders components twice in development,
  which would double the render counts.

## What I learned

A fair test changes one thing at a time and keeps everything else the same.

## Next

[Day 2](day-2.md): show the problem in React, then try the first fix.
