import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import { reactRefresh } from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
	{ ignores: ['dist', 'dist-ssr'] },
	js.configs.recommended,
	reactHooks.configs.flat.recommended,
	reactRefresh.configs.vite(),
	{
		files: ['src/**/*.{js,jsx}'],
		languageOptions: {
			globals: globals.browser,
			parserOptions: { ecmaFeatures: { jsx: true } },
		},
	},
	{
		files: ['api/**', 'scripts/**', '*.config.js'],
		languageOptions: { globals: globals.node },
	},
];
