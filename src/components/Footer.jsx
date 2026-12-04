export default function Footer({ t }) {
	return (
		<footer className='border-t border-line'>
			<div className='wrap flex flex-wrap items-center justify-between gap-4 py-8 text-mist'>
				<p suppressHydrationWarning>
					© {new Date().getFullYear()} Conception CT. {t.rights}.
				</p>
				<a href='#' className='text-link'>
					{t.top}
				</a>
			</div>
		</footer>
	);
}
