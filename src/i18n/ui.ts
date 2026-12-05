// Tous les textes communs du site, en français et en anglais.
// Pour changer un mot du menu ou du pied de page, c'est ici.

export const languages = {
	fr: 'Français',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

// Les pages du site et leur adresse dans chaque langue.
// La clé (ex. « about ») est la même dans les deux langues :
// c'est elle qui permet de passer d'une langue à l'autre sur la même page.
export const routes = {
	home: { fr: '/', en: '/en/' },
	about: { fr: '/a-propos/', en: '/en/about/' },
	projects: { fr: '/projets/', en: '/en/projects/' },
	phd: { fr: '/doctorat/', en: '/en/phd/' },
	contact: { fr: '/contact/', en: '/en/contact/' },
} as const;

export type PageKey = keyof typeof routes;

export const ui = {
	fr: {
		'site.name': 'Cheick Abdoul-Kabir',
		'site.tagline': 'La technologie au service de la gestion de projet et du développement durable',
		'nav.home': 'Accueil',
		'nav.about': 'À propos',
		'nav.projects': 'Projets',
		'nav.phd': 'Doctorat',
		'nav.contact': 'Contact',
		'lang.switch': 'English',
		'footer.made': 'Site construit avec Astro, dans le cadre de mon programme d’apprentissage par projets.',
		'wip': 'Page en construction.',
	},
	en: {
		'site.name': 'Cheick Abdoul-Kabir',
		'site.tagline': 'Technology serving project management and sustainable development',
		'nav.home': 'Home',
		'nav.about': 'About',
		'nav.projects': 'Projects',
		'nav.phd': 'PhD',
		'nav.contact': 'Contact',
		'lang.switch': 'Français',
		'footer.made': 'Site built with Astro, as part of my project-based learning programme.',
		'wip': 'Page under construction.',
	},
} as const;

export type UIKey = keyof (typeof ui)['fr'];

// Petite fonction pratique : t('nav.home') renvoie le bon texte selon la langue.
export function useTranslations(lang: Lang) {
	return function t(key: UIKey): string {
		return ui[lang][key] ?? ui[defaultLang][key];
	};
}
