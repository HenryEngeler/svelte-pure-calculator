// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import CalculatorPage from '../src/routes/calculator/+page.svelte';

describe('calculator page', () => {
	it('renders the calculator controls and initial display', () => {
		render(CalculatorPage);

		expect(screen.getByRole('status', { name: 'Calculator display' }).textContent).toContain('0');
		expect(screen.getByRole('button', { name: 'AC' })).toBeTruthy();
		expect(screen.getByRole('button', { name: 'Delete' })).toBeTruthy();
		expect(screen.getByRole('button', { name: '=' })).toBeTruthy();
	});

	it('updates the single display while entering an expression', async () => {
		render(CalculatorPage);

		await fireEvent.click(screen.getByRole('button', { name: '1' }));
		await fireEvent.click(screen.getByRole('button', { name: '+' }));
		await fireEvent.click(screen.getByRole('button', { name: '1' }));

		expect(screen.getByRole('status', { name: 'Calculator display' }).textContent).toContain('1 + 1');
	});

	it('evaluates an expression through the keypad', async () => {
		render(CalculatorPage);

		await fireEvent.click(screen.getByRole('button', { name: '1' }));
		await fireEvent.click(screen.getByRole('button', { name: '+' }));
		await fireEvent.click(screen.getByRole('button', { name: '1' }));
		await fireEvent.click(screen.getByRole('button', { name: '=' }));

		expect(screen.getByRole('status', { name: 'Calculator display' }).textContent).toContain('2');
	});

	it('clears the current calculation', async () => {
		render(CalculatorPage);

		await fireEvent.click(screen.getByRole('button', { name: '9' }));
		await fireEvent.click(screen.getByRole('button', { name: 'AC' }));

		expect(screen.getByRole('status', { name: 'Calculator display' }).textContent).toContain('0');
	});

	it('shows an error for division by zero', async () => {
		render(CalculatorPage);

		await fireEvent.click(screen.getByRole('button', { name: '8' }));
		await fireEvent.click(screen.getByRole('button', { name: '÷' }));
		await fireEvent.click(screen.getByRole('button', { name: '0' }));
		await fireEvent.click(screen.getByRole('button', { name: '=' }));

		expect(screen.getByRole('status', { name: 'Calculator display' }).textContent).toContain('Error');
	});

	it('supports delete and keyboard input', async () => {
		render(CalculatorPage);

		await fireEvent.keyDown(window, { key: '1' });
		await fireEvent.keyDown(window, { key: '2' });
		await fireEvent.keyDown(window, { key: 'Backspace' });

		expect(screen.getByRole('status', { name: 'Calculator display' }).textContent).toContain('1');
	});
});
