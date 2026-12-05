// Collection « projets » : une fiche (fichier .md) par projet, dans src/content/projets/.
// Chaque fiche contient le texte en français ET en anglais.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const bilingue = z.object({ fr: z.string(), en: z.string() });
const listeBilingue = z.object({ fr: z.array(z.string()), en: z.array(z.string()) });

const projets = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projets' }),
	schema: ({ image }) =>
		z.object({
			titre: bilingue,
			resume: bilingue, // 1 à 2 phrases pour la carte
			domaine: z.enum(['reseaux', 'ia-data-vr', 'gestion-se', 'communication']),
			statut: z.enum(['fait', 'encours', 'prevu']),
			periode: bilingue,
			ordre: z.number(), // plus petit = affiché en premier
			vedette: z.boolean().default(false),
			outils: z.array(z.string()).default([]),
			image: image().optional(),
			imageAlt: bilingue.optional(),
			video: z.string().optional(), // chemin dans public/ (ex. /videos/xxx.mp4) ; l’image de couverture porte le même nom en .jpg
			contexte: bilingue,
			realise: listeBilingue,
			resultats: listeBilingue.optional(),
		}),
});

export const collections = { projets };
