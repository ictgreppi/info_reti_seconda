import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://ictgreppi.github.io',
	base: '/info_reti_seconda',
	// Fix per Astro 6.4.x + @astrojs/mdx 5.0.x: riattiva esplicitamente le tabelle GFM nei file .mdx
	markdown: {
		gfm: true,
	},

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
							label: '🎮 Gioco: La Ghigliottina',
							link: '/giochi/ghigliottina-modulo-1/',
							attrs: { target: '_blank', rel: 'noopener noreferrer' },
						},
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
				{
					label: '💻 Modulo 3 — Programmazione C++ per Arduino',
					collapsed: true,
					items: [
						{ slug: 'lezioni/03-programmazione-arduino/00-overview' },
						{ slug: 'lezioni/03-programmazione-arduino/01-compilazione-setup-loop' },
						{ slug: 'lezioni/03-programmazione-arduino/02-variabili-tipi-memoria' },
						{ slug: 'lezioni/03-programmazione-arduino/03-decisioni-logica-booleana' },
						{ slug: 'lezioni/03-programmazione-arduino/04-cicli-for-while' },
						{ slug: 'lezioni/03-programmazione-arduino/05-funzioni-e-scope' },
						{ slug: 'lezioni/03-programmazione-arduino/06-array-e-sequenze' },
						{ slug: 'lezioni/03-programmazione-arduino/07-millis-e-debounce' },
						{ slug: 'lezioni/03-programmazione-arduino/08-ripasso' },
						{
							label: '🧪 Laboratorio Modulo 3',
							collapsed: false,
							autogenerate: { directory: 'lezioni/03-programmazione-arduino/lab' },
						},
					],
				},
				{
					label: '🤖 Modulo 4 — Sensori, Display e Attuatori',
					collapsed: true,
					items: [
						{ slug: 'lezioni/04-sensori-display-attuatori/00-overview' },
						{ slug: 'lezioni/04-sensori-display-attuatori/01-sensori-distanza-movimento' },
						{ slug: 'lezioni/04-sensori-display-attuatori/02-sensori-ambientali-librerie' },
						{ slug: 'lezioni/04-sensori-display-attuatori/03-display-7segmenti-lcd' },
						{ slug: 'lezioni/04-sensori-display-attuatori/04-keypad-e-joystick' },
						{ slug: 'lezioni/04-sensori-display-attuatori/05-servo-motore-e-attuazione' },
						{ slug: 'lezioni/04-sensori-display-attuatori/06-progetto-serratura-smart' },
						{ slug: 'lezioni/04-sensori-display-attuatori/07-ripasso' },
						{
							label: '🧪 Laboratorio Modulo 4',
							collapsed: false,
							autogenerate: { directory: 'lezioni/04-sensori-display-attuatori/lab' },
						},
					],
				},
			],
		}),
	],
});
