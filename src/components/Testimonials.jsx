import { testimonials } from '../content/testimonials';

export default function Testimonials({ lang, t }) {
	return (
		<section id='temoignages' className='section'>
			<div className='wrap'>
				<h2 className='section-title'>{t.title}</h2>
				{t.note && <p className='mt-5 text-mist'>{t.note}</p>}
				<div className='mt-12 gap-6 md:columns-2 lg:columns-3'>
					{testimonials.map(({ name, role, company, image, text }) => (
						<figure
							key={name}
							className='card-hover reveal mb-6 break-inside-avoid rounded-xl border border-line bg-panel p-7'
						>
							<blockquote>
								<p>{lang === 'fr' ? <>«&nbsp;{text.fr}&nbsp;»</> : <>“{text.en}”</>}</p>
							</blockquote>
							<figcaption className='mt-6 flex items-center gap-4'>
								<img
									src={image}
									alt=''
									width='48'
									height='48'
									loading='lazy'
									className='size-12 shrink-0 rounded-full object-cover'
								/>
								<span className='leading-snug'>
									<span className='block font-semibold'>{name}</span>
									<span className='block text-sm text-mist'>
										{role[lang]} {t.at} {company}
									</span>
								</span>
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
}
