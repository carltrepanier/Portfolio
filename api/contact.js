// Fonction Vercel : reçoit le formulaire de contact et l'envoie par Resend.
// La clé reste sur le serveur. Variables : RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
const LIMITS = { name: 100, email: 254, message: 5000 };
const MIN_FILL_MS = 3000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body, status = 200) => Response.json(body, { status });

export async function POST(request) {
	let data;
	try {
		data = await request.json();
	} catch {
		return json({ error: 'invalid' }, 400);
	}

	// Pièges à robots : champ caché rempli, ou formulaire envoyé trop vite.
	// On répond « succès » pour ne pas leur indiquer qu'ils sont repérés.
	if (data.website || !(Number(data.elapsed) >= MIN_FILL_MS)) return json({ ok: true });

	const name = String(data.name ?? '').trim();
	const email = String(data.email ?? '').trim();
	const message = String(data.message ?? '').trim();
	const lang = data.lang === 'en' ? 'en' : 'fr';

	if (
		!name ||
		!message ||
		!EMAIL.test(email) ||
		name.length > LIMITS.name ||
		email.length > LIMITS.email ||
		message.length > LIMITS.message
	) {
		return json({ error: 'invalid' }, 400);
	}

	const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
		console.error('Contact : variables Resend manquantes.');
		return json({ error: 'config' }, 500);
	}

	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from: `Site carltrepanier.net <${CONTACT_FROM_EMAIL}>`,
			to: [CONTACT_TO_EMAIL],
			reply_to: email,
			subject: `Nouveau message de ${name.replace(/[\r\n]+/g, ' ')}`,
			text: `Nom : ${name}\nCourriel : ${email}\nLangue du site : ${lang}\n\n${message}`,
		}),
	});

	if (!response.ok) {
		console.error('Contact : Resend a refusé l’envoi.', response.status, await response.text());
		return json({ error: 'send' }, 502);
	}

	return json({ ok: true });
}
