import mangoLab from '../assets/partners/mango-lab.webp';

// Agences récurrentes. `logo`, `since` et `role` sont facultatifs.
export const partners = [
	{
		name: 'Mango Lab',
		logo: mangoLab,
		since: { fr: 'Depuis avril 2024', en: 'Since April 2024' },
		role: {
			fr: "Développement et maintenance de sites WordPress et d'applications Laravel et Vue.js.",
			en: 'Development and maintenance of WordPress sites and Laravel and Vue.js applications.',
		},
	},
	{
		// À compléter : logo, date de début et rôle.
		name: 'Le Département Marketing',
	},
];

// Collaborations ponctuelles : le nom seulement.
export const otherAgencies = ['Adssys', 'Bonheur en vrac', 'Hébert Communication'];
