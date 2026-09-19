import { describe, expect, it } from 'vitest';
import { Calculator } from '../src/lib/calculator/calculator.svelte';

describe('Calculator adapter', () => {
	it('dispatches actions through its public API', () => {
		const calculator = new Calculator();

		calculator.addDigit('4');
		calculator.chooseOperation('+');
		calculator.addDigit('6');
		calculator.evaluate();

		expect(calculator.state.display).toBe('10');
		expect(calculator.history).toEqual(['4 + 6 = 10']);
	});

	it('exposes a formatted display', () => {
		const calculator = new Calculator();

		calculator.addDigit('1');
		calculator.addDigit('2');
		calculator.addDigit('3');
		calculator.addDigit('4');

		expect(calculator.formattedDisplay).toBe('1,234');
	});

	it('returns defensive state and history snapshots', () => {
		const calculator = new Calculator();
		calculator.addDigit('7');

		const state = calculator.state;
		const history = calculator.history;
		state.display = 'mutated';
		history.push('mutated');

		expect(calculator.state.display).toBe('7');
		expect(calculator.history).toEqual([]);
	});
});
