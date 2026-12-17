// The idea in four steps, for the start page. Diagnostics and output are what the
// TypeScript checklist and the runtime print for exactly this code.
import type { TutorialStep } from './types'

export const steps: TutorialStep[] = [
  {
    title: 'A comment is forgotten',
    show: 'output',
    description: `<p>You know the subtotal of a cart. Validation and tax are not decided yet, so you leave two comments.</p>
<p>The program runs, and nothing says that its total is wrong.</p>`,
    code: `export function checkout(cart: Cart): Receipt {
  // TODO: validate the cart
  // TODO: add tax
  return { total: cart.subtotal };
}`,
    diagnostics: [
      { line: 2, severity: 'warning', message: 'HOLEY0308 todo: validate the cart' },
      { line: 3, severity: 'warning', message: 'HOLEY0308 todo: add tax' },
    ],
    outputLabel: 'node main.ts',
    output: `{ total: 44.5 }`,
  },
  {
    title: 'A thrown error stops everything behind it',
    show: 'output',
    description: `<p>So you make the missing part loud: it throws.</p>
<p>Now nobody can forget it. But nobody can try the checkout either, because the program never gets past that line.</p>`,
    code: `export function checkout(cart: Cart): Receipt {
  // TODO: validate the cart
  const taxRate = taxRateFor(cart);
  return { total: cart.subtotal * (1 + taxRate) };
}

function taxRateFor(cart: Cart): number {
  throw new Error("not implemented");
}`,
    diagnostics: [
      { line: 2, severity: 'warning', message: 'HOLEY0308 todo: validate the cart' },
      { line: 8, severity: 'warning', message: 'HOLEY0501 missing: not implemented' },
    ],
    outputLabel: 'node main.ts',
    output: `checkout.ts:8
  throw new Error("not implemented");
        ^
Error: not implemented`,
  },
  {
    title: 'A hole says what is missing and runs anyway',
    show: 'output',
    description: `<p>A hole takes a description and, if the program needs one, a stand-in value.</p>
<p>The checkout runs with 20 % tax, and it says so each time it gets there. The stand-in cannot be mistaken for finished code.</p>`,
    code: `import { hole } from "holey";

export function checkout(cart: Cart): Receipt {
  hole("validate the cart");
  const taxRate = hole("read the tax rate", 0.2);
  return { total: cart.subtotal * (1 + taxRate) };
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0206 hole: validate the cart' },
      { line: 5, severity: 'info', message: 'HOLEY0206 hole: read the tax rate → number' },
    ],
    outputLabel: 'node main.ts',
    output: `◌ hole  validate the cart  (checkout.ts:4:3 in checkout)
◍ hole  read the tax rate  (checkout.ts:5:19 in checkout)
{ total: 53.4 }`,
  },
  {
    title: 'It stays on the list until it is filled',
    show: 'output',
    description: `<p>What must not run silently gets <code>todo()</code>: it is reported, then it throws.</p>
<p>The checklist shows everything that is left without running the program, and a release build fails while a hole remains.</p>`,
    code: `import { hole, todo } from "holey";

export function checkout(cart: Cart): Receipt {
  hole("validate the cart");
  const taxRate = hole("read the tax rate", 0.2);
  return { total: cart.subtotal * (1 + taxRate) };
}

export function refund(order: Order): number {
  return todo("calculate the refund");
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0206 hole: validate the cart' },
      { line: 5, severity: 'info', message: 'HOLEY0206 hole: read the tax rate → number' },
      { line: 10, severity: 'warning', message: 'HOLEY0501 missing: calculate the refund → number' },
    ],
    outputLabel: 'npx holey',
    output: `checkout.ts
  4:3    ℹ hole     validate the cart  HOLEY0206
  5:19   ℹ hole     read the tax rate  → number  HOLEY0206
  10:10  ⚠ missing  calculate the refund  → number  HOLEY0501

3 holes · 0 errors, 1 warnings, 2 infos`,
  },
]
