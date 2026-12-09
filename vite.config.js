import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// En développement, sert api/contact.js comme le fait Vercel en ligne.
function contactApi() {
	return {
		name: 'contact-api',
		apply: 'serve',
		configureServer(server) {
			Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''));
			server.middlewares.use('/api/contact', async (req, res) => {
				const chunks = [];
				for await (const chunk of req) chunks.push(chunk);
				const { POST } = await server.ssrLoadModule('/api/contact.js');
				const response =
					req.method === 'POST'
						? await POST(new Request('http://localhost/api/contact', { method: 'POST', body: Buffer.concat(chunks) }))
						: new Response(null, { status: 405 });
				res.statusCode = response.status;
				res.setHeader('Content-Type', response.headers.get('Content-Type') ?? 'text/plain');
				res.end(await response.text());
			});
		},
	};
}

export default defineConfig({
	plugins: [react(), tailwindcss(), contactApi()],
});
