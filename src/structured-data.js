import { PROFILES, SITE_URL, site } from './content/site';
import { services } from './content/services';
import { technologies } from './content/technologies';

// Où je travaille : Sherbrooke, l'Estrie, puis tout le Québec à distance.
const areaServed = (lang) => [
	{ '@type': 'City', name: 'Sherbrooke' },
	{ '@type': 'AdministrativeArea', name: lang === 'fr' ? 'Estrie' : 'Eastern Townships' },
	{ '@type': 'AdministrativeArea', name: lang === 'fr' ? 'Québec' : 'Quebec' },
];

// Décrit la page et la personne aux moteurs (schema.org). Seulement des faits visibles sur le site.
export function structuredData(lang) {
	const { meta, path } = site[lang];
	const url = SITE_URL + path;
	const person = `${SITE_URL}/#carl-trepanier`;
	const website = `${SITE_URL}/#site`;

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': website,
				url: `${SITE_URL}/`,
				name: 'Carl Trépanier',
				alternateName: 'Conception CT',
				inLanguage: Object.keys(site),
				publisher: { '@id': person },
			},
			{
				'@type': 'ProfilePage',
				'@id': `${url}#page`,
				url,
				name: meta.title,
				description: meta.description,
				inLanguage: lang,
				isPartOf: { '@id': website },
				mainEntity: { '@id': person },
			},
			{
				'@type': 'Person',
				'@id': person,
				name: 'Carl Trépanier',
				alternateName: 'Conception CT',
				url: `${SITE_URL}/`,
				jobTitle: meta.jobTitle,
				description: meta.description,
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Sherbrooke',
					addressRegion: 'QC',
					addressCountry: 'CA',
				},
				sameAs: PROFILES.map((profile) => profile.url),
				knowsAbout: technologies.map((technology) => technology.name),
				makesOffer: services.map(({ title, text }) => ({
					'@type': 'Offer',
					itemOffered: {
						'@type': 'Service',
						name: title[lang],
						description: text[lang],
						areaServed: areaServed(lang),
					},
				})),
			},
		],
	};
}
