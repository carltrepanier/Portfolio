import waves from '../assets/waves.svg';

export default function Hero({ t }) {
	return (
		<section className='relative isolate overflow-hidden'>
			<img
				src={waves}
				alt=''
				width='1000'
				height='900'
				className='hero-waves absolute -top-16 -right-72 -z-10 h-184 w-auto max-w-none opacity-45 sm:-right-40 sm:opacity-70 lg:-top-28 lg:-right-16 lg:h-232 lg:opacity-100'
			/>
			<div className='wrap hero-in flex min-h-[min(44rem,calc(100svh-11rem))] flex-col justify-center py-20'>
				<h1 className='font-extrabold'>
					<span className='block max-w-[11em] text-[clamp(2.75rem,7.4vw,5.75rem)] leading-[1.14] tracking-[-0.02em]'>
						{t.hello} <span className='hero-name text-violet'>{t.name}</span>
					</span>{' '}
					<span className='mt-6 block text-2xl leading-tight font-semibold sm:text-3xl'>
						{t.role}
					</span>
				</h1>
				<p className='mt-4 max-w-136 text-lg text-[#dfd9ff] sm:text-xl'>
					{t.lead}
				</p>
				<div className='mt-10 flex flex-wrap gap-4'>
					<a href='#portfolio' className='button button-primary'>
						{t.projects}
					</a>
					<a href='#contact' className='button button-secondary'>
						{t.contact}
					</a>
				</div>
			</div>
		</section>
	);
}
