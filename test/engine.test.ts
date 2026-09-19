import { describe, expect, it } from 'vitest';
import { calculatorReducer, evaluate, INITIAL_STATE } from '../src/lib/calculator/engine';
import type { CalculatorState } from '../src/lib/calculator/types';

describe('evaluate', () => {
	it.each([
		['+', '2', '3', '5'],
		['-', '7', '4', '3'],
		['*', '6', '5', '30'],
		['/', '8', '2', '4']
	] as const)('evaluates %s correctly', (operation, previous, current, expected) => {
		expect(evaluate(previous, current, operation)).toEqual({ kind: 'success', value: expected });
	});

	it('removes floating-point precision artifacts', () => {
		expect(evaluate('0.1', '0.2', '+')).toEqual({ kind: 'success', value: '0.3' });
	});

	it('returns an error for division by zero', () => {
		expect(evaluate('10', '0', '/')).toEqual({ kind: 'error', reason: 'division-by-zero' });
	});

	it('returns a typed error for invalid operands', () => {
		expect(evaluate('12abc', '2', '+')).toEqual({ kind: 'error', reason: 'invalid-operand' });
	});
});

describe('calculatorReducer', () => {
	it('adds digits and prevents duplicate leading zeroes', () => {
		const state = calculatorReducer(INITIAL_STATE, { type: 'ADD_DIGIT', payload: '0' });

		expect(state).toEqual(INITIAL_STATE);
		expect(calculatorReducer(state, { type: 'ADD_DIGIT', payload: '4' }).display).toBe('4');
	});

	it('supports decimal input only once', () => {
		let state = calculatorReducer(INITIAL_STATE, { type: 'ADD_DIGIT', payload: '.' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '5' });
		const unchanged = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '.' });

		expect(state.display).toBe('0.5');
		expect(unchanged).toBe(state);
	});

	it('stores the first operand and operation', () => {
		let state = calculatorReducer(INITIAL_STATE, { type: 'ADD_DIGIT', payload: '9' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '+' });

		expect(state.previousOperand).toBe('9');
		expect(state.operation).toBe('+');
		expect(state.overwrite).toBe(true);
	});

	it('replaces the display with the second operand after choosing an operation', () => {
		let state = calculatorReducer(INITIAL_STATE, { type: 'ADD_DIGIT', payload: '9' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '+' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '1' });

		expect(state.display).toBe('1');
		expect(state.previousOperand).toBe('9');
		expect(state.operation).toBe('+');
		expect(state.overwrite).toBe(false);
	});

	it('evaluates an expression and records its history', () => {
		let state = INITIAL_STATE;
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '9' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '+' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '1' });
		state = calculatorReducer(state, { type: 'EVALUATE' });

		expect(state.display).toBe('10');
		expect(state.previousOperand).toBeNull();
		expect(state.operation).toBeNull();
		expect(state.overwrite).toBe(true);
		expect(state.history).toEqual(['9 + 1 = 10']);
	});

	it('chains operations before evaluation', () => {
		let state = INITIAL_STATE;
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '2' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '+' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '3' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '*' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '4' });
		state = calculatorReducer(state, { type: 'EVALUATE' });

		expect(state.display).toBe('20');
		expect(state.history).toEqual(['5 * 4 = 20', '2 + 3 = 5']);
	});

	it('shows an error when a chained operation divides by zero', () => {
		let state = INITIAL_STATE;
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '8' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '/' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '0' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '+' });

		expect(state.display).toBe('Error');
		expect(state.operation).toBeNull();
	});

	it('safely ignores an incomplete operation state', () => {
		const state: CalculatorState = {
			...INITIAL_STATE,
			display: '2',
			previousOperand: '1',
			operation: null
		};

		expect(calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '+' })).toBe(state);
	});

	it('does not expose mutable initial history', () => {
		expect(Object.isFrozen(INITIAL_STATE.history)).toBe(true);
	});

	it('preserves history when clearing the current calculation', () => {
		const state: CalculatorState = {
			...INITIAL_STATE,
			display: '42',
			history: ['1 + 1 = 2']
		};

		const cleared = calculatorReducer(state, { type: 'CLEAR' });

		expect(cleared).toEqual({ ...INITIAL_STATE, history: ['1 + 1 = 2'] });
	});

	it('handles division by zero as a display error', () => {
		let state = INITIAL_STATE;
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '8' });
		state = calculatorReducer(state, { type: 'CHOOSE_OPERATION', payload: '/' });
		state = calculatorReducer(state, { type: 'ADD_DIGIT', payload: '0' });
		state = calculatorReducer(state, { type: 'EVALUATE' });

		expect(state.display).toBe('Error');
		expect(state.previousOperand).toBeNull();
		expect(state.operation).toBeNull();
	});

	it('deletes the last digit without mutating the input state', () => {
		const state = { ...INITIAL_STATE, display: '123' };
		const next = calculatorReducer(state, { type: 'DELETE_DIGIT' });

		expect(next.display).toBe('12');
		expect(state.display).toBe('123');
	});

	it('resets after deleting an error or completed result', () => {
		expect(
			calculatorReducer({ ...INITIAL_STATE, display: 'Error' }, { type: 'DELETE_DIGIT' }).display
		).toBe('0');
		expect(
			calculatorReducer({ ...INITIAL_STATE, display: '12', overwrite: true }, { type: 'DELETE_DIGIT' }).display
		).toBe('0');
	});
});
