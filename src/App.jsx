import About from './components/About';
import Contact from './components/Contact';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Partners from './components/Partners';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import { useEffect } from 'react';
import { site } from './content/site';
import { startReveals } from './motion';

export default function App({ lang }) {
	const t = site[lang];

	useEffect(() => startReveals(), []);

	return (
		<>
			<a href='#contenu' className='skip-link'>
				{t.skip}
			</a>
			<Navbar lang={lang} t={t.nav} />
			<main id='contenu'>
				<Hero t={t.hero} />
				<Partners lang={lang} t={t.partners} />
				<Services lang={lang} t={t.services} />
				<Projects lang={lang} t={t.projects} />
				<Testimonials lang={lang} t={t.testimonials} />
				<About t={t.about} />
				<Faq lang={lang} t={t.faq} />
				<Contact lang={lang} t={t.contact} />
			</main>
			<Footer t={t.footer} />
		</>
	);
}
