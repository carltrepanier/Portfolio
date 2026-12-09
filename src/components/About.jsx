import { technologies } from '../content/technologies';

export default function About({ t }) {
	return (
		<section id='a-propos' className='section border-t border-line'>
			<div className='wrap grid gap-14 lg:grid-cols-2 lg:gap-20'>
				<div>
					<h2 className='section-title'>{t.title}</h2>
					<div className='mt-6 max-w-xl space-y-5 text-lg text-mist'>
						{t.paragraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</div>
				<div>
					<h3 className='text-2xl font-extrabold'>{t.techTitle}</h3>
					<ul className='mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3'>
						{technologies.map(({ name, path }) => (
							<li key={name} className='tech-item reveal flex items-center gap-3'>
								<svg viewBox='0 0 24 24' className='size-6 shrink-0 fill-violet-soft' aria-hidden='true'>
									<path d={path} />
								</svg>
								{name}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
