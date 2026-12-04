import { useState } from 'react';

const env = import.meta.env;

export default function Contact({ t }) {
	const [status, setStatus] = useState('idle');

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (status === 'sending') return;
		const form = event.currentTarget;
		const data = new FormData(form);
		setStatus('sending');

		try {
			const { send } = await import('@emailjs/browser');
			await send(
				env.VITE_APP_EMAILJS_SERVICE_ID,
				env.VITE_APP_EMAILJS_TEMPLATE_ID,
				{
					from_name: data.get('name'),
					to_name: env.VITE_APP_EMAILJS_TO_NAME,
					from_email: data.get('email'),
					to_email: env.VITE_APP_EMAILJS_TO_EMAIL,
					message: data.get('message'),
				},
				{ publicKey: env.VITE_APP_EMAILJS_PUBLIC_KEY },
			);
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
					<div>
						<label htmlFor='name' className='mb-2 block font-medium'>
							{t.name}
						</label>
						<input id='name' name='name' type='text' autoComplete='name' required className='field' />
					</div>
					<div>
						<label htmlFor='email' className='mb-2 block font-medium'>
							{t.email}
						</label>
						<input id='email' name='email' type='email' autoComplete='email' required className='field' />
					</div>
					<div>
						<label htmlFor='message' className='mb-2 block font-medium'>
							{t.message}
						</label>
						<textarea id='message' name='message' rows={6} required className='field resize-y' />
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
