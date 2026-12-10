// Génère une page HTML complète par langue : dist/index.html (fr) et dist/en/index.html,
// ainsi que le plan du site pour les moteurs de recherche.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { render, languages, sitemap } = await import(
	pathToFileURL(resolve('dist-ssr/entry-server.js')).href
);
const template = await readFile('dist/index.html', 'utf8');

for (const { lang, path } of languages) {
	const { head, app } = render(lang);
	const html = template
		.replace('<html lang="fr">', `<html lang="${lang}">`)
		.replace('<!--head-->', () => head)
		.replace('<!--app-->', () => app);
	const dir = resolve('dist', `.${path}`);
	await mkdir(dir, { recursive: true });
	await writeFile(resolve(dir, 'index.html'), html);
}

await writeFile('dist/sitemap.xml', sitemap);
await rm('dist-ssr', { recursive: true });
