export type Operation = '+' | '-' | '*' | '/';

export type EvaluationResult =
  | { kind: 'success'; value: string }
  | { kind: 'error'; reason: 'invalid-operand' | 'division-by-zero' };

export type CalculatorState = {
  display: string;
  previousOperand: string | null;
  operation: Operation | null;
  overwrite: boolean;
  history: readonly string[];
};

export type Action =
  | { type: 'ADD_DIGIT'; payload: string }
  | { type: 'CHOOSE_OPERATION'; payload: Operation }
  | { type: 'CLEAR' }
  | { type: 'DELETE_DIGIT' }
  | { type: 'EVALUATE' };
