import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { SITE_URL, site } from './content/site';

export const languages = Object.entries(site).map(([lang, { path }]) => ({ lang, path }));

const escape = (text) =>
	text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

export function render(lang) {
	const { meta, path } = site[lang];
	const title = escape(meta.title);
	const description = escape(meta.description);
	const head = [
		`<title>${title}</title>`,
		`<meta name="description" content="${description}" />`,
		`<link rel="canonical" href="${SITE_URL}${path}" />`,
		...languages.map(
			(l) => `<link rel="alternate" hreflang="${l.lang}" href="${SITE_URL}${l.path}" />`,
		),
		`<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
		`<meta property="og:type" content="website" />`,
		`<meta property="og:title" content="${title}" />`,
		`<meta property="og:description" content="${description}" />`,
		`<meta property="og:url" content="${SITE_URL}${path}" />`,
		`<meta property="og:image" content="${SITE_URL}/og.jpg" />`,
		`<meta name="twitter:card" content="summary_large_image" />`,
	].join('\n\t\t');

	return {
		head,
		app: renderToString(
			<StrictMode>
				<App lang={lang} />
			</StrictMode>,
		),
	};
}
