import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://ProfPrivi.github.io',
	base: '/info_reti_seconda',

	integrations: [
		starlight({
			title: 'Scienze e Tecnologie Applicate',
			description: 'Appunti e materiale didattico per la classe seconda — Informatica e Reti (IISS Alessandro Greppi).',
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:wght@400;600&display=swap',
					},
				},
			],
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 4,
			},
			logo: {
				src: './src/assets/greppi_net.png',
			},
			favicon: '/favicon.svg',
			customCss: [
				'./src/styles/custom.css',
			],
			components: {
				ThemeSelect: './src/components/MenuToggle.astro',
				SiteTitle: './src/components/ScrollProgress.astro',
				Footer: './src/components/PageFooter.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/ProfPrivi' }
			],
			sidebar: [
				{
					label: '📚 Teoria',
					items: [
						{
							label: 'Introduzione al Corso',
							link: '/lezioni/',
						},
						{
							label: '⚡ Elettricità & Circuiti',
							autogenerate: { directory: 'lezioni/01-elettricita-e-circuiti' },
							collapsed: true,
						},
						{
							label: '♾️ Arduino',
							autogenerate: { directory: 'lezioni/03-arduino' },
							collapsed: true,
						},
						{
							label: '💻 Programmazione 1',
							collapsed: true,
							items: [
								{ slug: 'lezioni/04-programmazione-1/00-overview' },
								{ slug: 'lezioni/04-programmazione-1/01-basi' },
								{ slug: 'lezioni/04-programmazione-1/02-costanti-variabili' },
								{ slug: 'lezioni/04-programmazione-1/03-funzioni' },
								{ slug: 'lezioni/04-programmazione-1/04-setup' },
								{ slug: 'lezioni/04-programmazione-1/05-loop' },
								{ slug: 'lezioni/04-programmazione-1/06-if' },
								{ slug: 'lezioni/04-programmazione-1/07-logica-booleana' },
								{ slug: 'lezioni/04-programmazione-1/08-switch' },
								{
									label: '🔄️ 3.9 Cicli',
									autogenerate: { directory: 'lezioni/04-programmazione-1/09-cicli' },
									collapsed: true,
								},
								{ slug: 'lezioni/04-programmazione-1/10-array' },
								{ slug: 'lezioni/04-programmazione-1/11-ripasso' }
							]
						},
						{
							label: '🖥️ Programmazione 2',
							autogenerate: { directory: 'lezioni/05-programmazione-2' },
							collapsed: true,
						}
					]
				},
				{
					label: '📝 Esercizi',
					autogenerate: { directory: 'esercizi' },
					collapsed: true,
				},
				{
					label: '🛠️ Attività LAB',
					autogenerate: { directory: 'progetti' },
					collapsed: true,
				}
			],
		}),
	],
});
