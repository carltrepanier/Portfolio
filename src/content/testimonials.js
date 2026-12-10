import annick from '../assets/people/annick-st-denis.webp';
import emmanuelle from '../assets/people/emmanuelle-cote.webp';
import genevieve from '../assets/people/genevieve-tremblay.webp';
import liam from '../assets/people/liam-sanche.webp';
import martin from '../assets/people/martin-choquette-scott.webp';
import samuel from '../assets/people/samuel-garneau.webp';

// Les agences en premier. Le français est le texte original, l'anglais une traduction.
export const testimonials = [
	{
		name: 'Emmanuelle Côté',
		role: { fr: 'Gestionnaire de projets', en: 'Project manager' },
		company: 'Erod agence créative',
		image: emmanuelle,
		text: {
			fr: "Ma première collaboration avec Carl fut très positive! J'avais besoin de lui pour faire des modifications dans un site web désuet et il a traité ma demande avec grand professionnalisme. Je l'ai trouvé très à l'écoute de mes besoins, il m'a fait de bonnes suggestions, il était très efficace et fiable, ses indications étaient claires et il savait bien vulgariser les choses. Carl est définitivement une personne de confiance à qui vous pouvez confier vos mandats web!",
			en: 'My first collaboration with Carl was very positive! I needed him to make changes to an outdated website and he handled my request with great professionalism. I found him very attentive to my needs, he made good suggestions, he was very efficient and reliable, his directions were clear and he knew how to explain things simply. Carl is definitely someone you can trust with your web projects!',
		},
	},
	{
		name: 'Geneviève Tremblay',
		role: { fr: 'Stratège numérique', en: 'Digital strategist' },
		company: 'Bonheur en vrac',
		image: genevieve,
		text: {
			fr: 'Carl est un excellent collaborateur de notre équipe : Il est compétent, évidemment! Mais plus important encore, il est bien organisé, proactif et a une excellente attitude constructive face aux défis du développement web.',
			en: 'Carl is an excellent collaborator on our team: he is skilled, of course! But more importantly, he is well organized, proactive and has an excellent, constructive attitude toward the challenges of web development.',
		},
	},
	{
		name: 'Martin Choquette-Scott',
		role: { fr: 'Développeur web', en: 'Web developer' },
		company: 'Catapulte communication',
		image: martin,
		text: {
			fr: "Carl est un développeur Web exceptionnel dont la maîtrise technique et la créativité font de chaque projet un succès. Sa capacité à comprendre nos besoins et à les traduire en solutions fonctionnelles et innovantes est impressionnante. Travailler avec lui est toujours un plaisir, car il est réactif, professionnel et dédié à l'excellence.",
			en: 'Carl is an exceptional web developer whose technical mastery and creativity make every project a success. His ability to understand our needs and translate them into functional, innovative solutions is impressive. Working with him is always a pleasure, because he is responsive, professional and dedicated to excellence.',
		},
	},
	{
		name: 'Liam Sanche',
		role: { fr: 'Programmeur-analyste', en: 'Programmer-analyst' },
		company: 'Hébert Communication',
		image: liam,
		text: {
			fr: "Si vous voulez avoir un site web bien fait, je choisirais mon bon ami Carl à chaque fois. Je n'ai jamais rencontré une personne plus méticuleuse et axée sur les détails de ma vie.",
			en: "If you want a well-made website, I would choose my good friend Carl every time. I have never met a more meticulous and detail-oriented person in my life.",
		},
	},
	{
		name: 'Annick St-Denis',
		role: { fr: 'Conférencière', en: 'Speaker' },
		company: 'Conférence ASD',
		image: annick,
		text: {
			fr: "Carl est à l'écoute des besoins de son client et cherche à répondre aux demandes de manière professionnelle et créative!",
			en: "Carl listens to his client's needs and looks to meet requests in a professional and creative way!",
		},
	},
	{
		name: 'Samuel Garneau',
		role: { fr: 'Enseignant', en: 'Teacher' },
		company: 'Collège Multihexa',
		image: samuel,
		text: {
			fr: `Carl est une personne que j'ai eu le plaisir de voir évoluer en tant que programmeur tout au long de son parcours chez Multihexa. Pour le décrire en un mot, je choisirais "méticuleux". Les détails ne lui échappent pas, et il est prêt à investir le temps et les efforts nécessaires pour que tout soit conforme aux exigences. De plus, Carl prend l'initiative lorsque des questions sont soulevées, cherchant toujours à clarifier la situation. C'est le type de coéquipier que j'aurais été ravi d'avoir dans un autre contexte!`,
			en: `Carl is someone I had the pleasure of watching grow as a programmer throughout his time at Multihexa. To describe him in one word, I would choose "meticulous". Details don't escape him, and he is willing to put in the time and effort needed for everything to meet the requirements. Carl also takes the initiative when questions come up, always looking to clarify the situation. He is the kind of teammate I would have been delighted to have in another context!`,
		},
	},
];
