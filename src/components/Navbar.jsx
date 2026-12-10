import { useEffect, useRef, useState } from 'react';
import logo from '../assets/logo.webp';
import { site } from '../content/site';

function LanguageLink({ lang }) {
	const other = lang === 'fr' ? 'en' : 'fr';

	return (
		<a
			href={site[other].path}
			hrefLang={other}
			lang={other}
			aria-label={other === 'en' ? 'EN, English version' : 'FR, version française'}
			className='flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line font-semibold hover:border-violet-soft'
			onClick={(event) => {
				// Garde la section en cours de lecture.
				event.currentTarget.href = site[other].path + window.location.hash;
			}}
		>
			{other.toUpperCase()}
		</a>
	);
}

export default function Navbar({ lang, t }) {
	const [open, setOpen] = useState(false);
	const toggleRef = useRef(null);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event) => {
			if (event.key === 'Escape') {
				setOpen(false);
				toggleRef.current?.focus();
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [open]);

	return (
		<header className='sticky top-0 z-20 border-b border-line/60 bg-night/95'>
			<div className='wrap flex h-18 items-center justify-between gap-4'>
				<a href={site[lang].path} className='flex items-center gap-3 leading-tight'>
					<img src={logo} alt='' width='44' height='44' />
					<span>
						<span className='block font-semibold'>Carl Trépanier</span>
						<span className='block text-sm text-mist'>Conception CT</span>
					</span>
				</a>

				<div className='flex items-center gap-3 lg:gap-8'>
					<nav
						id='menu'
						aria-label={t.label}
						className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-line bg-night lg:static lg:block lg:border-0 lg:bg-transparent`}
					>
						<ul className='wrap flex flex-col py-3 lg:flex-row lg:gap-8 lg:p-0'>
							{t.links.map((link) => (
								<li key={link.id}>
									<a
										href={`#${link.id}`}
										onClick={() => setOpen(false)}
										className='nav-link flex min-h-12 items-center font-medium text-mist hover:text-white'
									>
										{link.title}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<LanguageLink lang={lang} />

					<button
						ref={toggleRef}
						type='button'
						aria-expanded={open}
						aria-controls='menu'
						aria-label={open ? t.close : t.open}
						onClick={() => setOpen(!open)}
						className='flex size-11 items-center justify-center lg:hidden'
					>
						<svg viewBox='0 0 24 24' className='size-7' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' aria-hidden='true'>
							<path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
						</svg>
					</button>
				</div>
			</div>
		</header>
	);
}
