import { inject } from '@vercel/analytics';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { site } from './content/site';
import './index.css';

inject();

const lang = /^\/en(\/|$)/.test(window.location.pathname) ? 'en' : 'fr';
const root = document.getElementById('root');
const app = (
	<StrictMode>
		<App lang={lang} />
	</StrictMode>
);

if (root.firstElementChild) {
	hydrateRoot(root, app);
} else {
	// En développement, la page n'est pas prérendue.
	document.documentElement.lang = lang;
	document.title = site[lang].meta.title;
	createRoot(root).render(app);
}
