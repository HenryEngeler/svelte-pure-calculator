import { describe, expect, it } from 'vitest';
import { formatDisplay } from '../src/lib/calculator/formatters';

describe('formatDisplay', () => {
	it.each([
		['0', '0'],
		['1234', '1,234'],
		['1234567.89', '1,234,567.89'],
		['12.', '12.'],
		['0.5', '0.5'],
		['Error', 'Error'],
		['-', '-']
	])('formats %s as %s', (input, expected) => {
		expect(formatDisplay(input)).toBe(expected);
	});

	it('returns an empty string for null and empty input', () => {
		expect(formatDisplay(null)).toBe('');
		expect(formatDisplay('')).toBe('');
	});

	it('returns an empty string for invalid numeric input', () => {
		expect(formatDisplay('not-a-number')).toBe('');
	});
});
