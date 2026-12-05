// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Adresse publique du site (GitHub Pages). Elle sert au plan du site
	// et aux liens complets de l'aperçu de partage.
	site: 'https://pastormajor16.github.io',

	// Deux langues : le français est la langue par défaut (adresse « / »),
	// l'anglais est sous « /en/ ».
	i18n: {
		defaultLocale: 'fr',
		locales: ['fr', 'en'],
		routing: {
			prefixDefaultLocale: false,
		},
	},

	// Plan du site pour Google (sitemap-index.xml), avec les versions FR/EN liées
	integrations: [
		sitemap({
			i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } },
		}),
	],
});
