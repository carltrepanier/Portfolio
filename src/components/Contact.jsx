import { useEffect, useRef, useState } from 'react';

export default function Contact({ lang, t }) {
	const [status, setStatus] = useState('idle');
	const openedAt = useRef(0);

	useEffect(() => {
		openedAt.current = Date.now();
	}, []);

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (status === 'sending') return;
		const form = event.currentTarget;
		const data = new FormData(form);
		setStatus('sending');

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...Object.fromEntries(data),
					lang,
					elapsed: Date.now() - openedAt.current,
				}),
			});
			if (!response.ok) throw new Error(`Contact : erreur ${response.status}`);
			form.reset();
			setStatus('success');
		} catch (error) {
			console.error(error);
			setStatus('error');
		}
	};

	return (
		<section id='contact' className='section border-t border-line bg-panel'>
			<div className='wrap grid gap-12 lg:grid-cols-2 lg:gap-20'>
				<div>
					<h2 className='section-title'>{t.title}</h2>
					<p className='mt-5 max-w-md text-lg text-mist'>{t.intro}</p>
				</div>

				<form onSubmit={handleSubmit} className='grid gap-6'>
					{/* Piège à robots : invisible et ignoré par les visiteurs. */}
					<div aria-hidden='true' className='absolute -left-[9999px] h-px w-px overflow-hidden'>
						<label htmlFor='website'>Website</label>
						<input id='website' name='website' type='text' tabIndex={-1} autoComplete='off' />
					</div>
					<div>
						<label htmlFor='name' className='mb-2 block font-medium'>
							{t.name}
						</label>
						<input id='name' name='name' type='text' autoComplete='name' required maxLength={100} className='field' />
					</div>
					<div>
						<label htmlFor='email' className='mb-2 block font-medium'>
							{t.email}
						</label>
						<input id='email' name='email' type='email' autoComplete='email' required maxLength={254} className='field' />
					</div>
					<div>
						<label htmlFor='message' className='mb-2 block font-medium'>
							{t.message}
						</label>
						<textarea id='message' name='message' rows={6} required maxLength={5000} className='field resize-y' />
					</div>
					<div>
						<button
							type='submit'
							aria-disabled={status === 'sending'}
							className='button button-primary w-full sm:w-auto'
						>
							{status === 'sending' ? t.sending : t.send}
						</button>
						<p role='status' className='mt-4 min-h-7 font-medium'>
							{status === 'success' && t.success}
							{status === 'error' && <span className='text-[#ffb4b4]'>{t.error}</span>}
						</p>
					</div>
				</form>
			</div>
		</section>
	);
}
