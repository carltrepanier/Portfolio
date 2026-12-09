import { faq } from '../content/faq';

export default function Faq({ lang, t }) {
	return (
		<section id='faq' className='section border-t border-line'>
			<div className='wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20'>
				<h2 className='section-title'>{t.title}</h2>
				<div className='divide-y divide-line border-y border-line'>
					{faq.map(({ question, answer }) => (
						<div key={question.fr} className='reveal py-7'>
							<h3 className='text-xl leading-snug font-semibold'>{question[lang]}</h3>
							<p className='mt-3 text-mist'>{answer[lang]}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
