import type { Diagnostic } from '../components/code-utils'
import type { TutorialStep } from './types'
// The real postcss-holey, bundled by scripts/build-playground.mjs.
// @ts-ignore: plain JavaScript bundle
import { compile } from '../../public/playground/holey-css.js'

// The page the stylesheet is applied to. Its base styles are the finished parts of the
// design; everything the tutorial's stylesheet sets is still open.
export const markup = `<style>
  body { display: grid; place-items: center; min-height: 100vh; box-sizing: border-box; background: #f7f6f3; }
  .card { width: min(100%, 19rem); box-sizing: border-box; color: #1b1a18; background: #fff; }
  .card small { font: 500 0.625rem/1 ui-monospace, Menlo, monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #a19d96; }
  .card h2 { margin: 0.5rem 0 0.2rem; font-size: 1.05rem; font-weight: 600; letter-spacing: -0.02em; }
  .card p { margin: 0; font-size: 0.8125rem; color: #6f6b65; }
  .card footer { display: flex; align-items: center; justify-content: space-between; margin-top: 1rem; }
  .card strong { font-size: 0.9375rem; font-weight: 600; }
  .buy { font: 500 0.8125rem/1 system-ui, sans-serif; padding: 0.5rem 0.9rem; border: 0; border-radius: 999px; cursor: pointer; }
</style>
<article class="card">
  <small>Houseplant</small>
  <h2>Monstera deliciosa</h2>
  <p>Grows holes as it matures.</p>
  <footer><strong>32 €</strong><button class="buy">Add to cart</button></footer>
</article>`

const page = (css: string) => `<!doctype html><html><head><style>
  body { margin: 0; padding: 16px; font: 14px/1.5 system-ui, sans-serif; }
</style></head><body>${markup}<style>${css}</style></body></html>`

const describe = (hole: any) =>
  (hole.todoCommentType ? `[${hole.todoCommentType}] ` : '') + hole.description + (hole.type === 'NotImplemented' ? ' (no value)' : '')

interface Draft extends Omit<TutorialStep, 'diagnostics' | 'preview' | 'output'> {
  mode?: 'development' | 'release'
}

const drafts: Draft[] = [
  {
    title: 'A stylesheet full of guesses',
    description: `<p>The card of the plant shop. The brand colour is not decided, and the padding is whatever looked right.</p>
<p>In a stylesheet a guess looks exactly like a decision. The comments are the only hint, and Holey reports them.</p>`,
    code: `/* TODO: agree on a spacing scale with design */

.card {
  padding: 1rem;
  border-radius: 12px;
  /* TODO: brand colour */
  background: #fbf1f3;
}

.buy {
  color: white;
  background: #1e4c09;
}`,
  },
  {
    title: 'Name the guess',
    description: `<p>Wrap the temporary value in <code>hole()</code> and describe what belongs there. The PostCSS plugin compiles it to the plain value, so the browser never sees a hole.</p>
<p>The guess is now on the list, with the property and the selector it belongs to.</p>`,
    code: `/* TODO: agree on a spacing scale with design */

.card {
  padding: 1rem;
  border-radius: 12px;
  background: hole("brand colour from the design team", #fbf1f3);
}

.buy {
  color: white;
  background: #1e4c09;
}`,
  },
  {
    title: 'Holes inside values',
    description: `<p>A hole can stand for a part of a value, and holes nest. Here the border is a stand-in, and so is the colour inside it.</p>
<p>The tagged comment is a hole comment: information, not a warning.</p>`,
    code: `/* TODO [Design]: agree on a spacing scale */

.card {
  padding: hole("card padding from the spacing scale", 1rem);
  border-radius: 12px;
  background: hole("brand colour from the design team", #fbf1f3);
  border: hole("card border", 1px solid hole("border colour token", #efc3ca));
}

.buy {
  color: white;
  background: #1e4c09;
}`,
    quiz: {
      question: 'What does the browser receive for the border?',
      options: [
        { label: 'border: hole("card border", …)', feedback: 'The plugin resolves every hole at build time.' },
        { label: 'border: 1px solid #efc3ca', correct: true, feedback: 'Both holes compile to their temporary values.' },
        { label: 'Nothing, the declaration is dropped', feedback: 'That only happens to a hole without a value.' },
      ],
    },
  },
  {
    title: 'A hole without a value',
    description: `<p>The shop has licensed a web font, but the files are not there yet. A hole without a temporary value is a <strong>missing implementation</strong>.</p>
<p>Its declaration is dropped, which is what a browser does with a declaration it cannot use. The button keeps the inherited font, and you get a warning.</p>`,
    code: `/* TODO [Design]: agree on a spacing scale */

.card {
  padding: hole("card padding from the spacing scale", 1rem);
  border-radius: 12px;
  background: hole("brand colour from the design team", #fbf1f3);
  border: hole("card border", 1px solid hole("border colour token", #efc3ca));
}

.buy {
  color: white;
  background: #1e4c09;
  font-family: hole("licensed web font");
}`,
  },
  {
    title: 'Try to release it',
    description: `<p>With <code>mode: "release"</code> every hole is a warning. Combine it with the "fail on warnings" switch of your build, and guesses cannot ship by accident.</p>`,
    code: `/* TODO [Design]: agree on a spacing scale */

.card {
  padding: hole("card padding from the spacing scale", 1rem);
  border-radius: 12px;
  background: hole("brand colour from the design team", #fbf1f3);
  border: hole("card border", 1px solid hole("border colour token", #efc3ca));
}

.buy {
  color: white;
  background: #1e4c09;
  font-family: hole("licensed web font");
}`,
    mode: 'release',
  },
  {
    title: 'Fill the holes',
    description: `<p>Design has delivered tokens. Every hole is replaced by a decision, and the list is empty.</p>`,
    code: `.card {
  padding: var(--space-4);
  border-radius: 12px;
  background: var(--brand-rose-100);
  border: 1px solid var(--brand-rose-200);
}

.buy {
  color: white;
  background: var(--brand-leaf-600);
  font-family: "Monstera Sans", sans-serif;
}`,
    mode: 'release',
  },
]

const tokens = `:root { --space-4: 1rem; --brand-rose-100: #fbf1f3; --brand-rose-200: #efc3ca; --brand-leaf-600: #1e4c09; }\n`

export const steps: TutorialStep[] = await Promise.all(
  drafts.map(async ({ mode, ...step }, index) => {
    const result = await compile(step.code, mode ?? 'development')
    const diagnostics: Diagnostic[] = result.diagnostics.map((d: any) => ({
      line: d.line,
      severity: d.severity,
      message: `${d.code} ${describe(d.hole)}`,
    }))
    const last = index === drafts.length - 1
    return {
      ...step,
      lang: 'css',
      diagnostics,
      outputLabel: 'Compiled CSS',
      output: result.css.trim(),
      preview: page((last ? tokens : '') + result.css),
    }
  })
)

export const playground = `/* TODO: agree on a spacing scale with design */

.card {
  padding: hole("card padding from the spacing scale", 1rem);
  border-radius: 12px;
  background: hole("brand colour from the design team", #fbf1f3);
  border: hole("card border", 1px solid hole("border colour token", #efc3ca));
}

.buy {
  /* TODO [Design]: hover and focus states */
  color: white;
  background: hole("call-to-action colour", #1e4c09);
  font-family: hole("licensed web font");
}
`
