import type { StorybookConfig } from '@storybook/sveltekit';
import viteFinal from './viteFinal';

const config: StorybookConfig = {
	stories: [
		'../src/**/*.mdx',
		'../src/**/*.stories.@(js|ts|svelte)',
		'../src/stories/**/*.mdx',
		'../src/stories/**/*.stories.@(js|ts|svelte)'
	],
	addons: [
		{
			name: '@storybook/addon-svelte-csf',
			options: {
				legacyTemplate: true
			}
		},
		'@storybook/addon-docs'
	],
	framework: {
		name: '@storybook/sveltekit',
		options: {},
	},
	staticDirs: ['../static'],
	viteFinal,
};

export default config;
