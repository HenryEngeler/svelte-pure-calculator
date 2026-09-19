// src/lib/calculator/formatters.ts
import type { Operation } from './types';

const INTEGER_FORMATTER = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0
});

export function formatOperation(operation: Operation | null): string {
  if (operation === '*') return '×';
  if (operation === '/') return '÷';
  return operation ?? '';
}

/**
 * Formats a display string with localized thousands separators,
 * preserving incomplete user input like trailing decimals ("12.") or negative signs ("-").
 */
export function formatDisplay(operand: string | null): string {
  if (operand === null || operand === '') return '';
  if (operand === 'Error') return 'Error';

  const [integer, decimal] = operand.split('.');

  // Preserve initial negative sign or empty integer states
  if (integer === '' || integer === '-') {
    return operand;
  }

  const parsedInteger = parseFloat(integer);
  if (isNaN(parsedInteger)) return '';

  const formattedInteger = INTEGER_FORMATTER.format(parsedInteger);

  // Preserve trailing dot or active typing after the decimal point
  if (decimal === undefined) {
    return formattedInteger;
  }

  return `${formattedInteger}.${decimal}`;
}
