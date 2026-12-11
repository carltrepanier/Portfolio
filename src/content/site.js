// Textes de l'interface, par langue.
export const SITE_URL = 'https://www.carltrepanier.net';

// Profils publics, affichés dans le pied de page et déclarés aux moteurs de recherche.
export const PROFILES = [
	{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/carl-tr%C3%A9panier-5702b6241/' },
	{ name: 'GitHub', url: 'https://github.com/carltrepanier' },
];

export const site = {
	fr: {
		path: '/',
		meta: {
			title: 'Carl Trépanier | Développeur web pigiste à Sherbrooke pour agences',
			description:
				"Développeur web pigiste à Sherbrooke, en sous-traitance pour les agences de l'Estrie et du Québec : sites WordPress, applications React, Next.js et Laravel, maintenance.",
			imageAlt: 'Carl Trépanier, Conception CT',
			locale: 'fr_CA',
			jobTitle: 'Développeur web full-stack pigiste',
		},
		skip: 'Aller au contenu',
		nav: {
			label: 'Navigation principale',
			open: 'Ouvrir le menu',
			close: 'Fermer le menu',
			links: [
				{ id: 'services', title: 'Services' },
				{ id: 'portfolio', title: 'Projets' },
				{ id: 'temoignages', title: 'Témoignages' },
				{ id: 'a-propos', title: 'À propos' },
				{ id: 'contact', title: 'Contact' },
			],
		},
		hero: {
			hello: 'Bonjour, je suis',
			name: 'Carl Trépanier',
			role: 'Développeur web pigiste pour agences',
			lead: "Développeur full-stack basé à Sherbrooke, j'épaule les agences de l'Estrie et de partout au Québec sur leurs sites WordPress et leurs applications web, du développement à la maintenance.",
			projects: 'Voir mes projets',
			contact: 'Me contacter',
		},
		partners: {
			title: 'Agences partenaires',
			others: "J'ai aussi collaboré avec",
		},
		services: {
			title: 'Services de développement web pour agences',
			intro: "Un projet complet ou quelques heures de renfort : je m'intègre à votre équipe et à vos façons de faire.",
		},
		projects: {
			title: 'Projets WordPress réalisés avec des agences',
			intro: "Des sites d'organisations québécoises dont je m'occupe en collaboration avec une agence.",
			role: 'Mon rôle',
			with: 'Avec',
			visit: 'Voir le site',
			code: 'Voir le code',
			newTab: '(nouvel onglet)',
			imageAlt: 'Page du site',
			moreTitle: 'Projets personnels et scolaires',
		},
		testimonials: { title: "Témoignages d'agences et de clients", at: 'chez', note: '' },
		about: {
			title: 'Qui suis-je ?',
			paragraphs: [
				"Je suis Carl Trépanier, développeur web full-stack pigiste à Sherbrooke, en Estrie, sous le nom de Conception CT. Je suis à l'aise autant avec un site WordPress existant qu'avec une application bâtie en React, Next.js ou Laravel.",
				"J'apprends rapidement et je collabore étroitement avec mes clients pour créer des solutions efficaces, évolutives et conviviales qui règlent de vrais problèmes.",
			],
			techTitle: 'Technologies',
		},
		faq: { title: 'Questions fréquentes des agences' },
		contact: {
			title: 'Parlons de votre projet',
			intro: "Décrivez-moi votre mandat, vos échéances et l'équipe en place. Je vous répondrai dès que possible.",
			name: 'Votre nom',
			email: 'Votre courriel',
			message: 'Votre message',
			send: 'Envoyer le message',
			sending: 'Envoi en cours…',
			success: 'Message envoyé, merci ! Je vous répondrai dès que possible.',
			error: "Le message n'a pas pu être envoyé. Votre texte est conservé : réessayez dans un instant.",
		},
		footer: { rights: 'Tous droits réservés', top: 'Retour en haut', newTab: '(nouvel onglet)' },
	},
	en: {
		path: '/en/',
		meta: {
			title: 'Carl Trépanier | Freelance web developer in Sherbrooke for agencies',
			description:
				'Freelance web developer in Sherbrooke, subcontracting for agencies in the Eastern Townships and across Quebec: WordPress sites, React, Next.js and Laravel applications, maintenance.',
			imageAlt: 'Carl Trépanier, Conception CT',
			locale: 'en_CA',
			jobTitle: 'Freelance full-stack web developer',
		},
		skip: 'Skip to content',
		nav: {
			label: 'Main navigation',
			open: 'Open menu',
			close: 'Close menu',
			links: [
				{ id: 'services', title: 'Services' },
				{ id: 'portfolio', title: 'Projects' },
				{ id: 'temoignages', title: 'Testimonials' },
				{ id: 'a-propos', title: 'About' },
				{ id: 'contact', title: 'Contact' },
			],
		},
		hero: {
			hello: "Hi, I'm",
			name: 'Carl Trépanier',
			role: 'Freelance web developer for agencies',
			lead: "I'm a full-stack developer based in Sherbrooke who supports agencies in the Eastern Townships and across Quebec on their WordPress sites and web applications, from development to maintenance.",
			projects: 'See my projects',
			contact: 'Contact me',
		},
		partners: {
			title: 'Partner agencies',
			others: "I've also worked with",
		},
		services: {
			title: 'Web development services for agencies',
			intro: 'A full project or a few hours of backup: I fit into your team and the way you work.',
		},
		projects: {
			title: 'WordPress projects delivered with agencies',
			intro: 'Websites for Quebec organizations that I look after together with an agency.',
			role: 'My role',
			with: 'With',
			visit: 'Visit the site',
			code: 'View the code',
			newTab: '(new tab)',
			imageAlt: 'Page from the site',
			moreTitle: 'Personal and school projects',
		},
		testimonials: {
			title: 'Testimonials from agencies and clients',
			at: 'at',
			note: 'Testimonials translated from French.',
		},
		about: {
			title: 'Who am I?',
			paragraphs: [
				"I'm Carl Trépanier, a freelance full-stack web developer in Sherbrooke, in the Eastern Townships, working as Conception CT. I'm as comfortable in an existing WordPress site as in an application built with React, Next.js or Laravel.",
				'I learn quickly and work closely with my clients to build efficient, scalable and user-friendly solutions that solve real problems.',
			],
			techTitle: 'Technologies',
		},
		faq: { title: 'Questions agencies ask' },
		contact: {
			title: "Let's talk about your project",
			intro: "Tell me about the work, your deadlines and the team in place. I'll get back to you as soon as I can.",
			name: 'Your name',
			email: 'Your email',
			message: 'Your message',
			send: 'Send message',
			sending: 'Sending…',
			success: "Message sent, thank you! I'll get back to you as soon as I can.",
			error: "Your message couldn't be sent. Your text is still here, so please try again in a moment.",
		},
		footer: { rights: 'All rights reserved', top: 'Back to top', newTab: '(new tab)' },
	},
};
