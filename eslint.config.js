import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import ts from 'typescript-eslint';

export default [
	{
		ignores: [
			'.svelte-kit/**',
			'build/**',
			'src/lib/paraglide/**',
			'testplace/**',
			'playwright-report/**',
			'test-results/**',
			'project.inlang/**',
			'coverage/**',
		],
	},
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		rules: {
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
				},
			],
			// Existing routes intentionally use plain href links for this root-mounted SPA.
			'svelte/no-navigation-without-resolve': 'off',
			// Non-reactive Maps/Sets in fetchers and persistence helpers do not need SvelteMap/SvelteSet.
			'svelte/prefer-svelte-reactivity': 'off',
		},
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				extraFileExtensions: ['.svelte'],
				parser: ts.parser,
			},
		},
	},
	{
		files: ['src/service-worker.js'],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.serviceworker,
			},
		},
	},
];
