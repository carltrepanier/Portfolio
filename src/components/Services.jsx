import { services } from '../content/services';

export default function Services({ lang, t }) {
	return (
		<section id='services' className='section'>
			<div className='wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20'>
				<div>
					<h2 className='section-title'>{t.title}</h2>
					<p className='mt-5 max-w-md text-lg text-mist'>{t.intro}</p>
				</div>
				<ul className='divide-y divide-line border-y border-line'>
					{services.map(({ title, text }) => (
						<li key={title.fr} className='service-row reveal grid gap-2 py-7 sm:grid-cols-[2fr_3fr] sm:gap-8'>
							<h3 className='text-xl leading-snug font-semibold'>{title[lang]}</h3>
							<p className='text-mist'>{text[lang]}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
