import { otherAgencies, partners } from '../content/partners';

export default function Partners({ lang, t }) {
	return (
		<section aria-labelledby='agences' className='border-y border-line bg-panel'>
			<div className='wrap py-12 lg:py-14'>
				<h2 id='agences' className='text-lg font-semibold text-mist'>
					{t.title}
				</h2>
				<ul className='mt-6 grid gap-8 md:grid-cols-2 md:gap-12'>
					{partners.map(({ name, logo, since, role }) => (
						<li key={name} className='reveal flex items-start gap-5'>
							{logo && (
								<img src={logo} alt='' width='64' height='64' className='size-16 rounded-lg' />
							)}
							<div>
								<h3 className='text-2xl leading-tight font-extrabold'>{name}</h3>
								{since && <p className='mt-1 text-violet-soft'>{since[lang]}</p>}
								{role && <p className='mt-2 max-w-md text-mist'>{role[lang]}</p>}
							</div>
						</li>
					))}
				</ul>
				<p className='mt-9 text-mist'>
					{t.others}{' '}
					<span className='font-medium text-white'>
						{new Intl.ListFormat(lang, { type: 'conjunction' }).format(otherAgencies)}
					</span>
					.
				</p>
			</div>
		</section>
	);
}
