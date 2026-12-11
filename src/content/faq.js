import { otherAgencies, partners } from './partners';

const list = (lang, items) => new Intl.ListFormat(lang, { type: 'conjunction' }).format(items);

// Chaque réponse doit se comprendre seule : c'est ce que citent les moteurs de recherche et les IA.
export const faq = [
	{
		question: {
			fr: 'Quels mandats une agence peut-elle vous confier ?',
			en: 'What work can an agency hand you?',
		},
		answer: {
			fr: "Le développement d'un site WordPress ou Next.js, une application web ou mobile, la maintenance de sites existants ou un renfort ponctuel pour votre équipe. Je travaille comme développeur web pigiste, en sous-traitance pour les agences.",
			en: 'Building a WordPress or Next.js site, a web or mobile application, maintaining existing sites, or short-term support for your team. I work as a freelance web developer, subcontracting for agencies.',
		},
	},
	{
		question: {
			fr: 'Pouvez-vous reprendre un site WordPress déjà en ligne ?',
			en: 'Can you take over an existing WordPress site?',
		},
		answer: {
			fr: "Oui. Je fais les mises à jour, les corrections et l'ajout de pages, et j'améliore la performance et la sécurité. C'est le type de travail que je fais avec Mango Lab pour la Chambre de commerce de Memphrémagog, l'ITAQ, Le Fil et Toi Moi Bébé.",
			en: 'Yes. I handle updates, fixes and new pages, and improve performance and security. This is the kind of work I do with Mango Lab for the Memphrémagog chamber of commerce, ITAQ, Le Fil and Toi Moi Bébé.',
		},
	},
	{
		question: {
			fr: 'Avec quelles technologies travaillez-vous ?',
			en: 'Which technologies do you work with?',
		},
		answer: {
			fr: 'WordPress et PHP pour les sites, Laravel, Vue.js, React, Next.js et Node.js pour les applications, et Payload avec PostgreSQL comme gestionnaire de contenu avec Next.js.',
			en: 'WordPress and PHP for websites, Laravel, Vue.js, React, Next.js and Node.js for applications, and Payload with PostgreSQL as the content management system with Next.js.',
		},
	},
	{
		question: {
			fr: 'Où êtes-vous situé ?',
			en: 'Where are you based?',
		},
		answer: {
			fr: "Je suis basé à Sherbrooke, en Estrie. Je travaille à distance avec des agences de partout au Québec.",
			en: "I'm based in Sherbrooke, in Quebec's Eastern Townships. I work remotely with agencies across Quebec.",
		},
	},
	{
		question: {
			fr: 'Avec quelles agences avez-vous travaillé ?',
			en: 'Which agencies have you worked with?',
		},
		answer: {
			fr: `Mes agences partenaires sont ${list('fr', partners.map((partner) => partner.name))}. J'ai aussi collaboré avec ${list('fr', otherAgencies)}.`,
			en: `My partner agencies are ${list('en', partners.map((partner) => partner.name))}. I've also worked with ${list('en', otherAgencies)}.`,
		},
	},
	{
		question: {
			fr: 'Comment commencer un mandat avec vous ?',
			en: 'How do we start a project with you?',
		},
		answer: {
			fr: "Écrivez-moi avec le formulaire ci-dessous en décrivant le mandat, vos échéances et l'équipe en place.",
			en: 'Write to me using the form below and describe the work, your deadlines and the team in place.',
		},
	},
];
