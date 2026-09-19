// src/lib/calculator/calculator.svelte.ts
import {
	calculatorReducer,
	INITIAL_STATE,
	formatDisplay,
	type Action,
	type Operation,
	type CalculatorState
} from './index';

export class Calculator {
  // $state.raw avoids deep proxying since the reducer produces immutable state objects
  #state = $state.raw<CalculatorState>(INITIAL_STATE);

  // Reactive getters
  get state(): CalculatorState {
    return {
      ...this.#state,
      history: [...this.#state.history]
    };
  }

  get formattedDisplay(): string {
    return formatDisplay(this.#state.display);
  }

  get previousOperand(): string | null {
    return this.#state.previousOperand;
  }

  get operation(): Operation | null {
    return this.#state.operation;
  }

  get history(): string[] {
    return [...this.#state.history];
  }

  // Central dispatch method
  dispatch(action: Action): void {
    this.#state = calculatorReducer(this.#state, action);
  }

  // Convenience methods
  addDigit(digit: string): void {
    this.dispatch({ type: 'ADD_DIGIT', payload: digit });
  }

  chooseOperation(operation: Operation): void {
    this.dispatch({ type: 'CHOOSE_OPERATION', payload: operation });
  }

  evaluate(): void {
    this.dispatch({ type: 'EVALUATE' });
  }

  clear(): void {
    this.dispatch({ type: 'CLEAR' });
  }

  deleteDigit(): void {
    this.dispatch({ type: 'DELETE_DIGIT' });
  }
}
