// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { gameConfigs } from './src/utils/siteConfig.ts';
// Group figure captions during Markdown rendering for both .md and .mdx guides.
import rehypeFigureCaptions from './src/utils/rehypeFigureCaptions.mjs';
import rehypeMvNotes, { loadMvNotes } from './src/utils/rehypeMvNotes.mjs';
import rehypeBasePath from './src/utils/rehypeBasePath.mjs';
import deliveryIntegration from './src/utils/deliveryIntegration.mjs';

const base = '/wiggler/';

// https://astro.build/config
export default defineConfig({
	site: 'https://skiddonakamura.github.io',
	base,
	// Preserve the existing spacing between inline guide content on Astro 7.
	compressHTML: true,
	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [
				rehypeKatex,
				rehypeFigureCaptions,
				[rehypeMvNotes, { sources: loadMvNotes() }],
				[rehypeBasePath, { base }],
			],
		}),
	},
	vite: {
		resolve: {
			alias: {
				'@components': '/src/components',
			},
		},
	},
	integrations: [
		starlight({
			title: 'Wiggler',
			logo: {
				src: '/src/assets/wigglis.webp',
				replacesTitle: true
			},
			// Set English as the default language for this site.
			defaultLocale: 'en',
			pagination: false,
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/skiddonakamura/wiggler' }],
			// Guide routes render their compact, data-driven navigation through component
			// overrides. Keep the Starlight fallback flat so it never recreates the
			// game → weapon → section tree behind the custom experience.
			sidebar: [
				...gameConfigs.map((game) => ({ label: game.label, link: `/${game.slug}/` })),
			],
			components: {
				MarkdownContent: './src/components/MarkdownContent.astro',
				Sidebar: './src/components/GuideSidebar.astro',
				PageTitle: './src/components/GuidePageTitle.astro',
				PageSidebar: './src/components/PageSidebar.astro',
			},
			editLink: {
				baseUrl: 'https://github.com/skiddonakamura/wiggler/edit/main/',
			},
		}),
		// MDX inherits the same unified processor and plugin order as Markdown.
		mdx(),
		deliveryIntegration(),
	],
});
