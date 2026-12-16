import type { TutorialStep } from './types'

const head = `import { hole, todo, choose } from "holey";
`

export const steps: TutorialStep[] = [
  {
    title: 'Write down what you know',
    description: `<p>You are building the checkout of a plant shop. You know how to add up a cart. Tax and shipping are somebody else's decision, and they have not made it yet.</p>
<p>So you do what everybody does: you leave comments. Holey reports each of them as a <strong>warning</strong>. Nobody has decided what should happen with them.</p>`,
    code: `${head}
export function checkout(cart: Cart, config: ShopConfig): Receipt {
  // TODO: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  // TODO: add tax
  // TODO: add shipping
  return { total: subtotal };
}`,
    diagnostics: [
      { line: 4, severity: 'warning', message: 'HOLEY0308 todo: validate the cart' },
      { line: 6, severity: 'warning', message: 'HOLEY0308 todo: add tax' },
      { line: 7, severity: 'warning', message: 'HOLEY0308 todo: add shipping' },
    ],
    outputLabel: 'node main.ts',
    output: `{ total: 38 }`,
  },
  {
    title: 'Tag what can wait',
    description: `<p>Validation is a good idea, but not today. Put a tag in brackets behind the keyword.</p>
<p>The comment is now a <strong>hole comment</strong>: it says how it should be handled, so it is only reported as information. Two warnings are left.</p>`,
    code: `${head}
export function checkout(cart: Cart, config: ShopConfig): Receipt {
  // TODO [Idea]: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  // TODO: add tax
  // TODO: add shipping
  return { total: subtotal };
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0307 comment: [Idea] validate the cart' },
      { line: 6, severity: 'warning', message: 'HOLEY0308 todo: add tax' },
      { line: 7, severity: 'warning', message: 'HOLEY0308 todo: add shipping' },
    ],
    outputLabel: 'node main.ts',
    output: `{ total: 38 }`,
    quiz: {
      question: 'Which comment does Holey still treat as a plain todo comment?',
      options: [
        { label: '// TODO [Refactor]: split this function', feedback: 'The tag makes it a hole comment.' },
        { label: '// TODO: split this function', correct: true, feedback: 'No tag, so nobody has decided how to handle it: a warning.' },
        { label: '// this is not a TODO', feedback: 'The keyword is not the first word, so this is no hole at all.' },
      ],
    },
  },
  {
    title: 'Make a hole that runs',
    description: `<p>The total is wrong without tax, and the rest of the shop needs a total. Replace the comment with <code>hole()</code>: a description and a stand-in value.</p>
<p>The program now runs with 20 % tax, says so every time it gets there, and the stand-in cannot be mistaken for real code.</p>`,
    code: `${head}
export function checkout(cart: Cart, config: ShopConfig): Receipt {
  // TODO [Idea]: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);
  // TODO: add shipping
  return { total: subtotal * (1 + taxRate) };
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0307 comment: [Idea] validate the cart' },
      { line: 6, severity: 'info', message: "HOLEY0206 hole: read the tax rate for the customer's country → number" },
      { line: 7, severity: 'warning', message: 'HOLEY0308 todo: add shipping' },
    ],
    outputLabel: 'node main.ts',
    output: `◍ hole  read the tax rate for the customer's country  (src/checkout.ts:6:19 in checkout)
{ total: 45.6 }`,
  },
  {
    title: 'Ask what fits',
    show: 'output',
    description: `<p>Holey knows the type a hole needs: <code>→ number</code>. With <code>--fits</code> it also lists what is already in scope and has that type.</p>
<p><code>config.taxRate</code> is right there. You may not want it yet, because tax depends on the country, but you did not have to go looking.</p>`,
    code: `${head}
export function checkout(cart: Cart, config: ShopConfig): Receipt {
  // TODO [Idea]: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);
  // TODO: add shipping
  return { total: subtotal * (1 + taxRate) };
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0307 comment: [Idea] validate the cart' },
      { line: 6, severity: 'info', message: "HOLEY0206 hole: read the tax rate for the customer's country → number" },
      { line: 7, severity: 'warning', message: 'HOLEY0308 todo: add shipping' },
    ],
    outputLabel: 'npx holey --fits',
    output: `src/checkout.ts
  4:6   ℹ comment  [Idea] validate the cart  HOLEY0307
  6:19  ℹ hole     read the tax rate for the customer's country  → number  HOLEY0206
          fits: subtotal · config.taxRate · config.freeShippingFrom
  7:6   ⚠ todo     add shipping  HOLEY0308`,
  },
  {
    title: 'Mark what must not run silently',
    show: 'output',
    description: `<p>Shipping is different: there is no sensible stand-in, and an order without shipping costs must never go through. Use <code>todo()</code>.</p>
<p>It reports the hole and then throws a <code>NotImplementedError</code>. It fits wherever a value is expected, so the code still type-checks.</p>`,
    code: `${head}
export function checkout(cart: Cart, config: ShopConfig): Receipt {
  // TODO [Idea]: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);
  const shipping: number = todo("calculate shipping for the chosen carrier");
  return { total: subtotal * (1 + taxRate) + shipping };
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0307 comment: [Idea] validate the cart' },
      { line: 6, severity: 'info', message: "HOLEY0206 hole: read the tax rate for the customer's country → number" },
      { line: 7, severity: 'warning', message: 'HOLEY0501 missing: calculate shipping for the chosen carrier → number' },
    ],
    outputLabel: 'node main.ts',
    output: `◍ hole  read the tax rate for the customer's country  (src/checkout.ts:6:19 in checkout)
✖ hole  calculate shipping for the chosen carrier  (src/checkout.ts:7:28 in checkout)
NotImplementedError: calculate shipping for the chosen carrier`,
    quiz: {
      question: 'When do you reach for todo() instead of hole()?',
      options: [
        { label: 'When the program should keep running with a stand-in', feedback: 'That is hole() with a temporary implementation.' },
        { label: 'When reaching this place without a real implementation would be wrong', correct: true, feedback: 'A missing implementation fails loudly instead of continuing with a guess.' },
        { label: 'When the note is only for me', feedback: 'That is a comment, tagged if you know what kind of note it is.' },
      ],
    },
  },
  {
    title: 'Let a person fill the hole',
    show: 'output',
    description: `<p>You want to show the checkout to the shop owner today. Let the hole <em>ask</em>: <code>choose()</code> pauses the program and offers the options in the terminal, in the Sidecar, or in the page.</p>
<p>Now you can try both carriers without touching the code, and find out together what should happen.</p>`,
    code: `${head}
export async function checkout(cart: Cart, config: ShopConfig): Promise<Receipt> {
  // TODO [Idea]: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);
  const carrier = await hole("let the customer pick a carrier", choose(["bike courier", "parcel service"]));
  const shipping = hole("calculate shipping for the chosen carrier", () => (carrier === "bike courier" ? 3.5 : 4.9));
  return { total: subtotal * (1 + taxRate) + shipping };
}`,
    diagnostics: [
      { line: 4, severity: 'info', message: 'HOLEY0307 comment: [Idea] validate the cart' },
      { line: 6, severity: 'info', message: "HOLEY0206 hole: read the tax rate for the customer's country → number" },
      { line: 7, severity: 'info', message: 'HOLEY0206 hole: let the customer pick a carrier → string' },
      { line: 8, severity: 'info', message: 'HOLEY0206 hole: calculate shipping for the chosen carrier → number' },
    ],
    outputLabel: 'node main.ts',
    output: `◍ hole  read the tax rate for the customer's country  (src/checkout.ts:6:19 in checkout)
◍ hole  let the customer pick a carrier  (src/checkout.ts:7:25 in checkout)

◍ Please choose: let the customer pick a carrier
  src/checkout.ts:7:25
  1) bike courier
  2) parcel service
  choose 1-2: 1
◍ hole  calculate shipping for the chosen carrier  (src/checkout.ts:8:20 in checkout)
{ total: 49.1 }`,
  },
  {
    title: 'Try to release it',
    show: 'output',
    description: `<p>The prototype works and has no warnings. That must not mean it ships. In a release build every hole is a <strong>warning</strong>, and the command fails while one is left.</p>
<p>This is your list of what stands between the prototype and production.</p>`,
    code: `${head}
export async function checkout(cart: Cart, config: ShopConfig): Promise<Receipt> {
  // TODO [Idea]: validate the cart
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);
  const carrier = await hole("let the customer pick a carrier", choose(["bike courier", "parcel service"]));
  const shipping = hole("calculate shipping for the chosen carrier", () => (carrier === "bike courier" ? 3.5 : 4.9));
  return { total: subtotal * (1 + taxRate) + shipping };
}`,
    diagnostics: [
      { line: 4, severity: 'warning', message: 'HOLEY0307 comment: [Idea] validate the cart' },
      { line: 6, severity: 'warning', message: "HOLEY0206 hole: read the tax rate for the customer's country → number" },
      { line: 7, severity: 'warning', message: 'HOLEY0206 hole: let the customer pick a carrier → string' },
      { line: 8, severity: 'warning', message: 'HOLEY0206 hole: calculate shipping for the chosen carrier → number' },
    ],
    outputLabel: 'npx holey --release',
    output: `src/checkout.ts
  4:6   ⚠ comment  [Idea] validate the cart  HOLEY0307
  6:19  ⚠ hole     read the tax rate for the customer's country  → number  HOLEY0206
  7:25  ⚠ hole     let the customer pick a carrier  → string  HOLEY0206
  8:20  ⚠ hole     calculate shipping for the chosen carrier  → number  HOLEY0206

4 holes · 0 errors, 4 warnings, 0 infos
exit code 1`,
  },
  {
    title: 'Fill the holes',
    description: `<p>The decisions are made: tax comes from the configuration, the carrier from the order, and validation happens before checkout.</p>
<p>Each hole is replaced by its real implementation. The list is empty, and the release build passes.</p>`,
    code: `import { shippingFor, type Carrier } from "./shipping";

export function checkout(cart: ValidCart, config: ShopConfig, carrier: Carrier): Receipt {
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const shipping = subtotal >= config.freeShippingFrom ? 0 : shippingFor(carrier);
  return { total: subtotal * (1 + config.taxRate) + shipping };
}`,
    diagnostics: [],
    outputLabel: 'npx holey --release',
    output: `No holes. Nothing left to fill in.
exit code 0`,
  },
]

export const playground = `import { hole, todo, choose, prompt } from "holey";

const cart = [
  { name: "Monstera deliciosa", price: 32 },
  { name: "Clay pot", price: 6 },
];
const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

hole("validate the cart");

const taxRate = hole("read the tax rate for the customer's country", 0.2);

const carrier = await hole(
  "let the customer pick a carrier",
  choose(["bike courier", "parcel service"]),
);

const shipping = hole("calculate shipping for the chosen carrier", () =>
  carrier === "bike courier" ? 3.5 : 4.9,
);

const total = subtotal * (1 + taxRate) + shipping;
console.log("Total: " + total.toFixed(2) + " €, delivered by " + carrier);

// Try it: replace the line above with
// todo("print a receipt");
`
