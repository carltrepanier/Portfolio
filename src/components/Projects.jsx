import { otherProjects, projects } from '../content/projects';

function ExternalLink({ href, label, name, newTab }) {
	return (
		<a href={href} target='_blank' rel='noopener noreferrer' className='text-link'>
			{label}
			<span className='sr-only'>
				{' '}
				{name} {newTab}
			</span>
		</a>
	);
}

export default function Projects({ lang, t }) {
	return (
		<section id='portfolio' className='section bg-panel'>
			<div className='wrap'>
				<h2 className='section-title'>{t.title}</h2>
				<p className='mt-5 max-w-2xl text-lg text-mist'>{t.intro}</p>

				<ul className='mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2'>
					{projects.map((project) => (
						<li key={project.name} className='project-card reveal flex flex-col'>
							<img
								src={project.image}
								alt={`${t.imageAlt} ${project.name}`}
								width='1200'
								height='624'
								loading='lazy'
								className='h-auto w-full rounded-xl border border-line'
							/>
							<h3 className='mt-6 text-2xl font-extrabold'>{project.name}</h3>
							<p className='text-violet-soft'>{project.client[lang]}</p>
							<p className='mt-3 text-mist'>
								<span className='font-semibold text-white'>
									{t.role}
									{lang === 'fr' ? ' : ' : ': '}
								</span>
								{project.role[lang]}
							</p>
							<p className='mt-3 text-sm text-mist'>
								{project.agency && `${t.with} ${project.agency} · `}
								{project.tags.join(', ')}
							</p>
							<div className='mt-2'>
								<ExternalLink
									href={project.url}
									label={t.visit}
									name={project.name}
									newTab={t.newTab}
								/>
							</div>
						</li>
					))}
				</ul>

				<h3 className='mt-24 text-2xl font-extrabold'>{t.moreTitle}</h3>
				<ul className='mt-6 divide-y divide-line border-y border-line'>
					{otherProjects.map((project) => (
						<li
							key={project.name}
							className='reveal grid items-center gap-x-8 gap-y-3 py-6 sm:grid-cols-[9rem_1fr] lg:grid-cols-[9rem_1fr_auto]'
						>
							<img
								src={project.image}
								alt=''
								width='1200'
								height='624'
								loading='lazy'
								className='hidden h-auto w-36 rounded-md border border-line sm:block'
							/>
							<div>
								<h4 className='text-lg font-semibold'>{project.name}</h4>
								<p className='text-mist'>{project.text[lang]}</p>
								<p className='mt-1 text-sm text-mist'>{project.tags.join(', ')}</p>
							</div>
							{(project.url || project.code) && (
								<div className='flex flex-wrap gap-x-6 sm:col-start-2 lg:col-start-3'>
									{project.url && (
										<ExternalLink href={project.url} label={t.visit} name={project.name} newTab={t.newTab} />
									)}
									{project.code && (
										<ExternalLink href={project.code} label={t.code} name={project.name} newTab={t.newTab} />
									)}
								</div>
							)}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
