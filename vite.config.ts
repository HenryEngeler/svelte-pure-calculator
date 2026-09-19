import tailwindcss from '@tailwindcss/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		tailwindcss(),
		svelteTesting(),
		sveltekit()
	],
	test: {
		coverage: {
			provider: 'v8',
			include: ['src/lib/calculator/**/*.ts'],
			exclude: ['src/lib/calculator/index.ts', 'src/lib/calculator/types.ts'],
			thresholds: {
				lines: 90,
				functions: 90,
				branches: 85,
				statements: 90
			}
		}
	}
});
