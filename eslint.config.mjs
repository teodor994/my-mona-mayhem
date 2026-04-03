import js from '@eslint/js';
import astroParser from 'astro-eslint-parser';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const sharedTsRules = {
	'no-unused-vars': 'off',
	'@typescript-eslint/no-unused-vars': [
		'error',
		{
			argsIgnorePattern: '^_',
			varsIgnorePattern: '^_',
		},
	],
	'@typescript-eslint/consistent-type-imports': 'error',
	'object-curly-spacing': ['error', 'always'],
	'comma-dangle': ['error', 'always-multiline'],
};

export default [
	{
		ignores: ['dist/**', 'node_modules/**', '.astro/**'],
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ['**/*.{js,mjs,cjs,ts,tsx}'],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		rules: sharedTsRules,
	},
	{
		files: ['**/*.astro'],
		languageOptions: {
			parser: astroParser,
			parserOptions: {
				parser: tseslint.parser,
			},
			globals: {
				...globals.browser,
				Astro: 'readonly',
			},
		},
		plugins: {
			'@typescript-eslint': tseslint.plugin,
		},
		rules: sharedTsRules,
	},
];