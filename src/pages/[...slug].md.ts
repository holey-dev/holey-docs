// Every page of the docs as Markdown, at the page's address with `.md` in place of
// the trailing slash: /learn/rust/ → /learn/rust.md, the start page → /index.md.
// Agents read these instead of the HTML.
import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
// The plugin keeps this helper to itself; it renders a page and turns the HTML into Markdown.
import { entryToSimpleMarkdown } from '../../node_modules/starlight-llms-txt/entryToSimpleMarkdown'
import { addressOf } from '../llms'

export const prerender = true

export async function getStaticPaths() {
  const docs = await getCollection('docs', (doc) => !doc.data.draft)
  return docs.map((doc) => ({ params: { slug: doc.id }, props: { doc } }))
}

export const GET: APIRoute = async (context) => {
  const { doc } = context.props
  const page = new URL(addressOf(doc.id), context.site)
  const description = doc.data.hero?.tagline || doc.data.description
  const body = (await entryToSimpleMarkdown(doc, context, false))
    // Links between pages lead to the Markdown versions.
    .replace(/\]\(\/((?:[\w-]+\/)*[\w-]+)\/(#[^)]*)?\)/g, (_, path, hash = '') => `](${context.site}${path}.md${hash})`)
    .replace(/\]\(\/(#[^)]*)?\)/g, (_, hash = '') => `](${context.site}index.md${hash})`)
  const parts = [
    `# ${doc.data.hero?.title || doc.data.title}`,
    description ? `> ${description}` : '',
    `Source: ${page} · All pages: ${new URL('/llms.txt', context.site)}`,
    body,
  ]
  return new Response(parts.filter(Boolean).join('\n\n') + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
