# Task: odd stored rows must not break the stock screen

Files: `utils/screenRows.ts` (write the two functions) and `screen/loadData.ts` (use them).

## Problem
1. A stored order can hold an empty entry (`null`) in a line's `components` list. The screen reads `entry.status` and fails.
2. An older stored stock row has no `quantityInStock` (it has the old field `quantity`, or no figure at all). The screen calls
   `quantityInStock.toLocaleString()` and fails.

## Required: `utils/screenRows.ts` (no imports)
`figureRows(rows)`
- A row whose `quantityInStock` is a finite number is returned as the SAME object, unchanged (0 and negatives included).
- Otherwise the row is returned as a shallow copy with `quantityInStock` set to
  `Number(row.quantityInStock !== undefined ? row.quantityInStock : row.quantity) || 0`.
- Order and number of rows are kept; all other fields are kept; an entry that is not an object is returned as it is.
- An input that is not a list gives `[]`.

`withoutEmptyParts(orders)`
- In every `orders[n].items[m].components` list, drop the entries that are `null`, not an object, or a list. A `components`
  that is present but not a list reads as `[]`; a missing (`undefined` or `null`) one stays as it is.
- An order or line that needs no change is returned as the SAME object; otherwise a shallow copy. All other fields kept.
- Orders, lines, or `items` that are missing or odd must not throw; leave them as they are.
- An input that is not a list gives `[]`.

Both: never modify the input (nothing is written back).

## Required: `screen/loadData.ts`
Pass the stock rows through `figureRows` before `setItems`, and the orders through `withoutEmptyParts` before `setAllOrders`.
Import them from `'../utils/screenRows.ts'`. Change nothing else there: same reads, same setters, same order.

## Success
- A test file of your own, `test/screenRows.test.mjs` (plain `node:assert`, run with `node test/screenRows.test.mjs`),
  covers both functions and `loadData` with a fake service, and passes.
