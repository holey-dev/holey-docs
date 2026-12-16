import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Diagnostic } from '../components/code-utils'
import type { TutorialStep } from './types'
// The real analyzer and element of @holey/html, bundled by scripts/build-playground.mjs.
// @ts-ignore: plain JavaScript bundle
import { analyzeHtml } from '../../public/playground/holey-html.js'

const element = readFileSync(join(process.cwd(), 'public/playground/holey-hole.global.js'), 'utf8')

const page = (body: string, off = false) => `<!doctype html><html${off ? ' data-holey="off"' : ''}><head><style>
  body { margin: 0; padding: 16px; font: 14px/1.5 system-ui, sans-serif; color: #2b1620; background: #fff; }
  h1 { font-size: 1.2rem; margin: 0 0 .6rem; }
  table { border-collapse: collapse; margin: .4rem 0; }
  td, th { border: 1px solid #e3cfd7; padding: .25rem .7rem; text-align: left; }
  button { font: inherit; padding: .35rem 1rem; border-radius: 999px; border: 0; background: #c2255c; color: #fff; }
</style></head><body>${body}<script>${element}</script></body></html>`

function diagnose(source: string, mode: 'development' | 'release' = 'development'): Diagnostic[] {
  return analyzeHtml(source, { filePath: 'index.html', mode }).diagnostics.map((d: any) => ({
    line: d.information.location.lineNumber,
    severity: d.severity,
    message: `${d.code} ${d.message}`,
  }))
}

interface Draft extends Omit<TutorialStep, 'diagnostics' | 'preview'> {
  mode?: 'development' | 'release'
}

const drafts: Draft[] = [
  {
    title: 'A page with things missing',
    description: `<p>The product page of the plant shop. The heading is real. The price table waits for the billing service, and nobody has designed the reviews yet.</p>
<p>Comments mark the gaps. Holey reports them, exactly like in code, but the page shows no sign of them.</p>`,
    code: `<h1>Monstera deliciosa</h1>

<!-- TODO: price table from the billing service -->
<!-- TODO: customer reviews -->

<button>Add to cart</button>`,
  },
  {
    title: 'Put a stand-in into the hole',
    description: `<p>Wrap temporary markup in <code>&lt;holey-hole&gt;</code> and describe what belongs there.</p>
<p>The markup renders exactly as it would without the wrapper. During development it gets a dashed outline, so everybody who looks at the page can tell the stand-in from the real thing.</p>`,
    code: `<h1>Monstera deliciosa</h1>

<holey-hole description="price table from the billing service">
  <table>
    <tr><th>Size</th><th>Price</th></tr>
    <tr><td>Small</td><td>32 €</td></tr>
  </table>
</holey-hole>
<!-- TODO: customer reviews -->

<button>Add to cart</button>`,
  },
  {
    title: 'A hole can be empty',
    description: `<p>For the reviews there is no stand-in yet. An empty hole shows a placeholder with its description, so the gap is visible in the layout and in every screenshot.</p>
<p>The placeholder is hidden from screen readers: assistive technology only ever sees real content.</p>`,
    code: `<h1>Monstera deliciosa</h1>

<holey-hole description="price table from the billing service">
  <table>
    <tr><th>Size</th><th>Price</th></tr>
    <tr><td>Small</td><td>32 €</td></tr>
  </table>
</holey-hole>
<holey-hole description="customer reviews" tag="Design"></holey-hole>

<button>Add to cart</button>`,
    quiz: {
      question: 'What does the tag attribute do?',
      options: [
        { label: 'It changes how the hole looks', feedback: 'The look is the same; use CSS custom properties to theme it.' },
        { label: 'It says what kind of hole this is, so holes can be filtered', correct: true, feedback: 'Like the tag of a hole comment: [Design], [Billing], or your own.' },
        { label: 'It hides the hole in production', feedback: 'That is what a release build is for.' },
      ],
    },
  },
  {
    title: 'Mark what must not be shown',
    description: `<p>A payment form that only looks like one is dangerous. Mark it <code>missing</code>: its content is hidden and a red placeholder takes its place.</p>
<p>This is the markup counterpart of a missing implementation, and a warning even during development.</p>`,
    code: `<h1>Monstera deliciosa</h1>

<holey-hole description="price table from the billing service">
  <table>
    <tr><th>Size</th><th>Price</th></tr>
    <tr><td>Small</td><td>32 €</td></tr>
  </table>
</holey-hole>
<holey-hole description="customer reviews" tag="Design"></holey-hole>

<holey-hole description="payment form" missing>
  <button>Pay now</button>
</holey-hole>`,
  },
  {
    title: 'Try to release it',
    description: `<p>In a release build every hole is a warning, and <code>holey-html --release</code> fails while one is left.</p>
<p>The marks are a development aid. <code>&lt;html data-holey="off"&gt;</code> removes them, and the page looks the way it would ship: with the stand-in, without the missing parts.</p>`,
    code: `<h1>Monstera deliciosa</h1>

<holey-hole description="price table from the billing service">
  <table>
    <tr><th>Size</th><th>Price</th></tr>
    <tr><td>Small</td><td>32 €</td></tr>
  </table>
</holey-hole>
<holey-hole description="customer reviews" tag="Design"></holey-hole>

<holey-hole description="payment form" missing>
  <button>Pay now</button>
</holey-hole>`,
    mode: 'release',
  },
  {
    title: 'Fill the holes',
    description: `<p>The billing service delivers the table, the reviews are designed, the payment form is real. Remove the wrappers.</p>
<p>No holes are left, and nothing of Holey remains in the page.</p>`,
    code: `<h1>Monstera deliciosa</h1>

<price-table product="monstera-deliciosa"></price-table>
<customer-reviews product="monstera-deliciosa"></customer-reviews>

<button>Add to cart</button>`,
    mode: 'release',
  },
]

export const steps: TutorialStep[] = drafts.map(({ mode, ...step }) => ({
  ...step,
  lang: 'html',
  diagnostics: diagnose(step.code, mode),
  preview: page(step.code, mode === 'release'),
}))

export const playground = `<h1>Monstera deliciosa</h1>

<!-- TODO: add a photo of the plant -->
<!-- TODO [Idea]: show related plants -->

<holey-hole description="price table from the billing service" tag="Billing">
  <table>
    <tr><th>Size</th><th>Price</th></tr>
    <tr><td>Small</td><td>32 €</td></tr>
  </table>
</holey-hole>

<holey-hole description="customer reviews"></holey-hole>

<holey-hole description="payment form" missing>
  <button>Pay now</button>
</holey-hole>
`
