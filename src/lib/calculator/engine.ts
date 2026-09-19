// src/lib/calculator/engine.ts
import type { Action, CalculatorState, EvaluationResult, Operation } from './types';

export const INITIAL_STATE: Readonly<CalculatorState> = {
  display: '0',
  previousOperand: null,
  operation: null,
  overwrite: false,
  history: Object.freeze([])
};

/**
 * Pure function to execute single arithmetic operations with floating-point precision handling.
 */
export function evaluate(prev: string, current: string, operation: Operation): EvaluationResult {
  const operandPattern = /^-?(?:\d+\.?\d*|\.\d+)$/;
  if (!operandPattern.test(prev) || !operandPattern.test(current)) {
    return { kind: 'error', reason: 'invalid-operand' };
  }

  const prevNum = Number(prev);
  const currentNum = Number(current);

  let computation = 0;
  switch (operation) {
    case '+':
      computation = prevNum + currentNum;
      break;
    case '-':
      computation = prevNum - currentNum;
      break;
    case '*':
      computation = prevNum * currentNum;
      break;
    case '/':
      if (currentNum === 0) {
        return { kind: 'error', reason: 'division-by-zero' };
      }
      computation = prevNum / currentNum;
      break;
  }

  // Strips IEEE 754 floating-point rounding artifacts (e.g., 0.1 + 0.2 -> 0.3)
  return { kind: 'success', value: Number(computation.toPrecision(12)).toString() };
}

/**
 * Pure state reducer handling all state transitions.
 */
export function calculatorReducer(state: CalculatorState,action: Action): CalculatorState {
  switch (action.type) {
    case 'ADD_DIGIT': {
      if (state.display === 'Error') {
        return {
          ...state,
          display: action.payload === '.' ? '0.' : action.payload,
          overwrite: false
        };
      }

      if (state.overwrite) {
        return {
          ...state,
          display: action.payload === '.' ? '0.' : action.payload,
          overwrite: false
        };
      }

      if (action.payload === '0' && state.display === '0') return state;
      if (action.payload === '.' && state.display.includes('.')) return state;

      return {
        ...state,
        display:
          state.display === '0' && action.payload !== '.'
            ? action.payload
            : `${state.display}${action.payload}`
      };
    }

    case 'CHOOSE_OPERATION': {
      if (state.display === 'Error') return state;

      if (state.previousOperand === null) {
        return {
          ...state,
          operation: action.payload,
          previousOperand: state.display,
          overwrite: true
        };
      }

      if (state.overwrite) {
        return {
          ...state,
          operation: action.payload
        };
      }

      if (state.operation === null) return state;

      const result = evaluate(state.previousOperand, state.display, state.operation);
      if (result.kind === 'error') {
        return {
          ...INITIAL_STATE,
          display: 'Error',
          history: state.history
        };
      }

      return {
        ...state,
        previousOperand: result.value,
        operation: action.payload,
        display: result.value,
        overwrite: true,
        history: [`${state.previousOperand} ${state.operation} ${state.display} = ${result.value}`, ...state.history]
      };
    }

    case 'EVALUATE': {
      if (
        state.operation === null ||
        state.previousOperand === null ||
        state.overwrite
      ) {
        return state;
      }

      const result = evaluate(state.previousOperand, state.display, state.operation);

      if (result.kind === 'error') {
        return {
          ...INITIAL_STATE,
          display: 'Error',
          history: state.history
        };
      }

      const historyEntry = `${state.previousOperand} ${state.operation} ${state.display} = ${result.value}`;

      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        display: result.value,
        history: [historyEntry, ...state.history]
      };
    }

    case 'DELETE_DIGIT': {
      if (state.overwrite || state.display === 'Error') {
        return { ...state, display: '0', overwrite: false };
      }

      if (state.display.length === 1) {
        return { ...state, display: '0' };
      }

      return {
        ...state,
        display: state.display.slice(0, -1)
      };
    }

    case 'CLEAR':
      return {
        ...INITIAL_STATE,
        history: state.history
      };

    default:
      return state;
  }
}
