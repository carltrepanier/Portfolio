import ccm from '../assets/projects/ccm.webp';
import conferenceAsd from '../assets/projects/conference-asd.webp';
import itaq from '../assets/projects/itaq.webp';
import lefil from '../assets/projects/lefil.webp';
import metaversus from '../assets/projects/metaversus-clone.webp';
import nike from '../assets/projects/nike-clone.webp';
import toiMoiBebe from '../assets/projects/toi-moi-bebe.webp';

// Pour ajouter un projet : déposer une image WebP de 1200 x 624 px dans
// src/assets/projects, l'importer ci-dessus, puis copier un des blocs.
export const projects = [
	{
		name: 'CCM',
		client: {
			fr: 'Chambre de commerce de Memphrémagog',
			en: 'Memphrémagog chamber of commerce',
		},
		role: {
			fr: 'Maintenance et mises à jour du site, et modifications pour améliorer sa performance.',
			en: 'Site maintenance and updates, plus changes to improve performance.',
		},
		agency: 'Mango Lab',
		tags: ['WordPress', 'PHP', 'JavaScript', 'CSS'],
		image: ccm,
		url: 'https://ccmemphremagog.com/',
	},
	{
		name: 'ITAQ',
		client: {
			fr: 'Institut de technologie agroalimentaire du Québec',
			en: "Quebec's agri-food technology institute",
		},
		role: {
			fr: 'Création de la page « Services aux entreprises », maintenance, mises à jour et autres modifications.',
			en: 'Built the business services page, and handle maintenance, updates and other changes.',
		},
		agency: 'Mango Lab',
		tags: ['WordPress', 'PHP', 'JavaScript', 'CSS'],
		image: itaq,
		url: 'https://www.itaq.ca/',
	},
	{
		name: 'Le Fil',
		client: { fr: 'Journal du CIUSSS de Montréal', en: 'Montreal CIUSSS news site' },
		role: {
			fr: 'Maintenance et mises à jour du site, et modifications pour améliorer sa performance.',
			en: 'Site maintenance and updates, plus changes to improve performance.',
		},
		agency: 'Mango Lab',
		tags: ['WordPress', 'PHP', 'JavaScript', 'CSS'],
		image: lefil,
		url: 'https://lefil.ciusssestmtl.net/',
	},
	{
		name: 'Toi Moi Bébé',
		client: { fr: 'CIUSSS de Montréal', en: 'Montreal CIUSSS' },
		role: {
			fr: 'Maintenance du site, amélioration visuelle de certaines pages et renforcement de la sécurité.',
			en: 'Site maintenance, visual improvements to selected pages and stronger security.',
		},
		agency: 'Mango Lab',
		tags: ['WordPress', 'PHP', 'JavaScript', 'CSS'],
		image: toiMoiBebe,
		url: 'https://toimoibebe.ca/',
	},
];

export const otherProjects = [
	{
		name: 'Nike clone',
		text: {
			fr: 'Reproduction éducative du site, sans affiliation avec Nike.',
			en: 'Educational rebuild of the site, not affiliated with Nike.',
		},
		tags: ['React', 'Vite', 'Tailwind CSS'],
		image: nike,
		url: 'https://nikeclone.carltrepanier.net/',
		code: 'https://github.com/carltrepanier/Nike_clone',
	},
	{
		name: 'Metaversus clone',
		text: {
			fr: 'Reproduction éducative du site, sans affiliation avec Metaversus.',
			en: 'Educational rebuild of the site, not affiliated with Metaversus.',
		},
		tags: ['Next.js', 'React', 'Tailwind CSS'],
		image: metaversus,
		url: 'https://metaversusclone.carltrepanier.net/',
		code: 'https://github.com/carltrepanier/Metaversus_clone',
	},
	{
		name: 'Conférence ASD',
		text: {
			fr: 'Projet scolaire : gestion des conférenciers, des conférences, des clients et des réservations.',
			en: 'School project: managing speakers, talks, clients and bookings.',
		},
		tags: ['ASP.NET MVC', 'SQL', 'CSS'],
		image: conferenceAsd,
	},
];
