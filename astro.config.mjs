import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://ictgreppi.github.io',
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
					label: 'Introduzione al Corso',
					link: '/lezioni/',
				},
				{
					label: '⚡ Modulo 1 — Elettricità & Circuiti',
					collapsed: true,
					items: [
						{ slug: 'lezioni/01-elettricita-e-circuiti/00-overview' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/01-fondamenti-elettricita' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/02-legge-di-ohm' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/03-grandezze-elettriche-e-multimetro' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/04-breadboard' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/05-circuiti-elettrici' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/06-analogico-vs-digitale' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/07-led' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/08-rele' },
						{ slug: 'lezioni/01-elettricita-e-circuiti/09-ripasso' },
						{
							label: '🧪 Laboratorio Modulo 1',
							collapsed: false,
							autogenerate: { directory: 'lezioni/01-elettricita-e-circuiti/lab' },
						},
					],
				},
				{
					label: '♾️ Modulo 2 — Arduino',
					collapsed: true,
					items: [
						{ slug: 'lezioni/02-arduino/00-overview' },
						{ slug: 'lezioni/02-arduino/01-storia-e-open-source' },
						{ slug: 'lezioni/02-arduino/02-scheda-e-sicurezza' },
						{ slug: 'lezioni/02-arduino/03-breadboard-alimentazione-ide' },
						{ slug: 'lezioni/02-arduino/04-uscite-digitali-pwm-rgb' },
						{ slug: 'lezioni/02-arduino/05-ingressi-digitali-pulsanti' },
						{ slug: 'lezioni/02-arduino/06-ingressi-analogici-seriale' },
						{ slug: 'lezioni/02-arduino/07-ripasso' },
						{
							label: '🧪 Laboratorio Modulo 2',
							collapsed: false,
							autogenerate: { directory: 'lezioni/02-arduino/lab' },
						},
					],
				},
			],
		}),
	],
});
