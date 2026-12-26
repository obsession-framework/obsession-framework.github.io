// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	/* GitHub Pages: the repository obsession-framework.github.io in the organization obsession-framework. */
	site: 'https://obsession-framework.github.io',
	integrations: [
		starlight({
			title: 'Obsession',
			favicon: '/favicon.svg',
			/* Analytics. The home page has its own head, so src/pages/index.astro has the same script.
			   `defer`, not `async`: a cached async script can run before the links with data-goatcounter-click exist. */
			head: [
				{
					tag: 'script',
					attrs: {
						'data-goatcounter': 'https://obsession.goatcounter.com/count',
						defer: true,
						src: 'https://gc.zgo.at/count.js',
					},
				},
			],
			components: {
				ThemeProvider: './src/components/starlight/ThemeProvider.astro',
				ThemeSelect: './src/components/starlight/ThemeSelect.astro',
				Header: './src/components/starlight/Header.astro',
			},
			customCss: ['./src/styles/fonts.css', './src/styles/starlight.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/danyazero/obsession' }],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Introduction', slug: 'start/introduction' },
						{ label: 'Installation', slug: 'start/installation' },
						{ label: 'Your first page', slug: 'start/first-page' },
						{ label: 'Tutorial: a todo app', slug: 'guides/todo' },
					],
				},
				{
					label: 'Core concepts',
					items: [
						{ label: 'Components', slug: 'concepts/components' },
						{ label: 'Views', slug: 'concepts/views' },
						{ label: 'State', slug: 'concepts/state' },
						{ label: 'Event handlers', slug: 'concepts/handlers' },
						{ label: 'Lists', slug: 'concepts/lists' },
						{ label: 'Two-way binding', slug: 'concepts/bound' },
						{ label: 'Styles', slug: 'concepts/styles' },
					],
				},
				{
					label: 'Server',
					items: [
						{ label: 'Pages and the head', slug: 'server/pages' },
						{ label: 'Loading data', slug: 'server/loaders' },
						{ label: 'Server handlers', slug: 'server/handlers' },
						{ label: 'Errors and failures', slug: 'server/errors' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Java you can write', slug: 'reference/java-subset' },
						{ label: 'Elements and attributes', slug: 'reference/elements' },
						{ label: 'Style properties', slug: 'reference/styles' },
						{ label: 'Compiler errors', slug: 'reference/diagnostics' },
						{ label: 'Configuration', slug: 'reference/configuration' },
					],
				},
				{
					label: 'Architecture',
					items: [
						{ label: 'The build pipeline', slug: 'architecture/build' },
						{ label: 'Rendering and hydration', slug: 'architecture/rendering' },
						{ label: 'Server calls', slug: 'architecture/server-calls' },
						{ label: 'Modules', slug: 'architecture/modules' },
						{ label: 'Benchmarks', slug: 'guides/benchmarks' },
					],
				},
			],
		}),
	],
});
