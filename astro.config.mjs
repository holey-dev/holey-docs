// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import llmsIndex from './integrations/llms-index.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://holey.dev',
	integrations: [
		starlight({
			title: 'Holey',
			plugins: [
				starlightLlmsTxt({
					// Controls that only make sense with a pointer are left out of the Markdown.
					customSelectors: { all: ['.fw-switch', '.language-picker', '.framework-select-wrapper', '.sl-anchor-link', '.tk-map', '.pg-bar'] },
				}),
			],
			description: 'Hole-Driven Development: write incomplete, but executable and evolvable software.',
			favicon: '/favicon.png',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/holey-dev/holey-docs' },
			],
			components: {
				Head: './src/components/Head.astro',
				Sidebar: './src/components/CustomSidebar.astro',
				Hero: './src/components/Hero.astro',
				Header: './src/components/Header.astro',
				Footer: './src/components/Footer.astro',
				PageSidebar: './src/components/PageSidebar.astro',
			},
			expressiveCode: {
				themes: ['vitesse-dark', 'vitesse-light'],
				styleOverrides: {
					borderRadius: '10px',
					borderColor: 'var(--holey-line)',
					codeBackground: 'var(--holey-surface)',
					codeFontSize: '0.8125rem',
					frames: {
						shadowColor: 'transparent',
						editorTabBarBackground: 'var(--holey-surface)',
						editorActiveTabBackground: 'var(--holey-surface)',
						editorActiveTabIndicatorTopColor: 'transparent',
						editorActiveTabIndicatorBottomColor: 'var(--holey-rose)',
						editorTabBarBorderBottomColor: 'var(--holey-line)',
						terminalBackground: 'var(--holey-surface)',
						terminalTitlebarBackground: 'var(--holey-surface)',
						terminalTitlebarBorderBottomColor: 'var(--holey-line)',
						frameBoxShadowCssValue: 'none',
					},
				},
			},
			customCss: ['./src/styles/theme.css', './src/styles/framework.css'],
			head: [
				{
					tag: 'script',
					content: `try{var f=new URLSearchParams(location.search).get('framework')||localStorage.getItem('holey-framework');if(f)document.documentElement.dataset.framework=f}catch(e){}`,
				},
			],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Why a Monstera?', slug: 'concepts/monstera' },
						{ label: 'Getting started', slug: 'getting-started' },
					],
				},
				{
					label: 'Interactive tutorials',
					items: [
						{ slug: 'learn' },
						{ slug: 'learn/typescript' },
						{ slug: 'learn/csharp' },
						{ slug: 'learn/ruby' },
						{ slug: 'learn/rust' },
						{ slug: 'learn/html' },
						{ slug: 'learn/css' },
					],
				},
				{
					label: 'Holes in code',
					items: [
						{ label: 'The four kinds of holes', slug: 'holes' },
						{ label: 'Replacing placeholders', slug: 'replacing-placeholders' },
						{ label: 'Checklists and release builds', slug: 'tooling' },
						{ label: 'Interactive holes and the Sidecar', slug: 'interactive-holes' },
						{ label: 'API reference', slug: 'api' },
					],
				},
				{
					label: 'Holes in markup and styles',
					items: [
						{ label: 'HTML', slug: 'web/html' },
						{ label: 'CSS', slug: 'web/css' },
					],
				},
				{
					label: 'Coding agents',
					items: [
						{ label: 'Holey and coding agents', slug: 'agents' },
						{ label: 'The Holey skill', slug: 'agents/skill' },
						{
							label: 'Holes in conversations',
							items: [
								{ label: 'Claude Code', slug: 'claude' },
								{ label: 'Working with the pane', slug: 'claude/pane' },
								{ label: 'How holes are found', slug: 'claude/how-it-works' },
								{ label: 'VS Code', slug: 'agents/vscode' },
								{ label: 'Codex', slug: 'agents/codex' },
								{ label: 'Gemini CLI', slug: 'agents/gemini' },
							],
						},
					],
				},
				{
					label: 'Concepts',
					items: [
						{ label: 'Hole-Driven Development', slug: 'concepts/hole-driven-development' },
						{ label: 'Specification', slug: 'concepts/specification' },
						{ label: 'Ideas for ECMAScript', slug: 'web/ecmascript' },
					],
				},
			],
		}),
		llmsIndex(),
	],
});
