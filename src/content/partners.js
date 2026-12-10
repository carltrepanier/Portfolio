import leDepartementMarketing from '../assets/partners/le-departement-marketing.svg';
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
		name: 'Le Département Marketing',
		logo: leDepartementMarketing,
		since: { fr: 'Depuis février 2026', en: 'Since February 2026' },
		role: {
			fr: "Développement de sites WordPress et d'applications Next.js.",
			en: 'Development of WordPress sites and Next.js applications.',
		},
	},
];

// Collaborations ponctuelles : le nom seulement.
export const otherAgencies = [
	'Adssys',
	'Agence Leadstream',
	'Attitude Marketing',
	'Bonheur en vrac',
	'Catapulte Communication',
	'Destination Web',
	'Elmire',
	'Erod agence créative',
	'WebLoft',
];
