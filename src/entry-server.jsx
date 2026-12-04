import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { SITE_URL, site } from './content/site';
import { structuredData } from './structured-data';

export const languages = Object.entries(site).map(([lang, { path }]) => ({ lang, path }));

const escape = (text) =>
	text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${languages
	.map(
		({ path }) => `	<url>
		<loc>${SITE_URL}${path}</loc>
${languages
	.map((l) => `		<xhtml:link rel="alternate" hreflang="${l.lang}" href="${SITE_URL}${l.path}" />`)
	.join('\n')}
	</url>`,
	)
	.join('\n')}
</urlset>
`;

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
		`<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
		`<meta property="og:type" content="website" />`,
		`<meta property="og:site_name" content="Carl Trépanier" />`,
		`<meta property="og:locale" content="${meta.locale}" />`,
		`<meta property="og:title" content="${title}" />`,
		`<meta property="og:description" content="${description}" />`,
		`<meta property="og:url" content="${SITE_URL}${path}" />`,
		`<meta property="og:image" content="${SITE_URL}/og.jpg" />`,
		`<meta property="og:image:width" content="1200" />`,
		`<meta property="og:image:height" content="630" />`,
		`<meta property="og:image:alt" content="${escape(meta.imageAlt)}" />`,
		`<meta name="twitter:card" content="summary_large_image" />`,
		`<script type="application/ld+json">${JSON.stringify(structuredData(lang)).replaceAll('<', '\\u003c')}</script>`,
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
