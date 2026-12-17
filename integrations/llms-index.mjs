// Writes /llms.txt (llmstxt.org) after the build: what Holey is, and every page of
// the docs as a link to its Markdown version. It replaces the shorter index of the
// starlight-llms-txt plugin, which only links the two files that hold everything.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, relative } from 'node:path'

const about = `Holey is a set of libraries and tools for Hole-Driven Development: you mark what is unfinished as a hole, the program keeps running around it, and the tools list what is left.

- A hole is a call such as \`hole("validate the cart")\` (TypeScript, Ruby), \`Hole.Todo("validate the cart")\` (C#) or \`hole!("validate the cart")\` (Rust). It takes a description and, optionally, a stand-in value.
- There are four kinds of holes, each with a diagnostic code: todo comment (HOLEY0308), hole comment \`TODO [Tag]: …\` (HOLEY0307), missing implementation (HOLEY0501) and side-effect hole (HOLEY0206).
- In development most holes are information; a release build treats them as warnings and fails while one is left.
- Holey exists for TypeScript and JavaScript, C# and .NET, Ruby, Rust, HTML and CSS, and as a skill and plugins for coding agents.
- The packages are not published to npm, NuGet, RubyGems or crates.io yet. Install commands in these docs describe the planned package names.`

/** The sections of the index: the first whose test matches a page takes it. */
const sections = [
  { title: 'Start here', test: (id) => ['index', 'getting-started', 'holes', 'concepts/hole-driven-development'].includes(id) },
  { title: 'Tutorials', test: (id) => id === 'learn' || id.startsWith('learn/') },
  { title: 'Coding agents', test: (id) => /^(agents|claude)(\/|$)/.test(id) },
  { title: 'Guides and reference', test: (id) => !id.startsWith('concepts/') && id !== 'web/ecmascript' },
  { title: 'Concepts', test: () => true },
]

const markdownFiles = (folder) =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name)
    if (entry.isDirectory()) return entry.name === 'playground' || entry.name.startsWith('_') ? [] : markdownFiles(path)
    return entry.name.endsWith('.md') ? [path] : []
  })

export default function llmsIndex() {
  let site
  return {
    name: 'holey-llms-index',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site
      },
      'astro:build:done': ({ dir }) => {
        const dist = fileURLToPath(dir)
        const link = (path) => new URL(path, site).href
        // Each Markdown page opens with "# title" and, mostly, "> description".
        const left = markdownFiles(dist)
          .map((file) => {
            const text = readFileSync(file, 'utf8')
            return {
              id: relative(dist, file).replace(/\.md$/, '').split('\\').join('/'),
              title: /^# (.+)$/m.exec(text)?.[1] ?? '',
              description: /^> (.+)$/m.exec(text)?.[1],
            }
          })
          .sort((a, b) => a.id.localeCompare(b.id))

        const parts = ['# Holey', '> Hole-Driven Development: write incomplete, but executable and evolvable software.', about]
        for (const section of sections) {
          const pages = left.filter((page) => section.test(page.id))
          for (const page of pages) left.splice(left.indexOf(page), 1)
          if (pages.length === 0) continue
          // The start page and overview pages lead their section.
          pages.sort((a, b) => Number(b.id === 'index') - Number(a.id === 'index') || a.id.split('/').length - b.id.split('/').length)
          const lines = pages.map(({ id, title, description }) => `- [${id === 'index' ? 'Holey' : title}](${link(`/${id}.md`)})${description ? `: ${description}` : ''}`)
          parts.push(`## ${section.title}`, lines.join('\n'))
        }
        parts.push(
          '## Optional',
          [
            `- [Complete documentation](${link('/llms-full.txt')}): every page in one file`,
            `- [Abridged documentation](${link('/llms-small.txt')}): every page in one file, without notes and tips`,
            '- [The Holey skill](https://github.com/holey-dev/holey-skill): an agent skill that teaches a coding agent to work with holes',
          ].join('\n')
        )
        writeFileSync(join(dist, 'llms.txt'), parts.join('\n\n') + '\n')
      },
    },
  }
}
