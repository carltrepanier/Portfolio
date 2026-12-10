import { PROFILES } from '../content/site';

export default function Footer({ t }) {
	return (
		<footer className='border-t border-line'>
			<div className='wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-mist'>
				<p suppressHydrationWarning>
					© {new Date().getFullYear()} Carl Trépanier, Conception CT. {t.rights}.
				</p>
				<div className='flex flex-wrap gap-x-8'>
					{PROFILES.map(({ name, url }) => (
						<a key={name} href={url} target='_blank' rel='me noopener noreferrer' className='text-link'>
							{name}
							<span className='sr-only'> {t.newTab}</span>
						</a>
					))}
					<a href='#' className='text-link'>
						{t.top}
					</a>
				</div>
			</div>
		</footer>
	);
}
