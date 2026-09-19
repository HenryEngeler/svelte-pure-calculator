<script lang="ts">
  import { Calculator } from '$lib/calculator';
  import type { Operation } from '$lib/calculator';

  const calculator = new Calculator();

  function chooseOperation(operation: Operation): void {
    calculator.chooseOperation(operation);
  }

  function displayOperation(operation: Operation | null): string {
    if (operation === '*') return '×';
    if (operation === '/') return '÷';
    return operation ?? '';
  }

  function displayValue(): string {
    if (!calculator.previousOperand || !calculator.operation) {
      return calculator.formattedDisplay;
    }

    const expression = `${calculator.previousOperand} ${displayOperation(calculator.operation)}`;
    return calculator.state.overwrite ? expression : `${expression} ${calculator.formattedDisplay}`;
  }
</script>

<div class="flex-1 flex items-center justify-center p-4">
  <div class="card bg-base-200 w-80 shadow-2xl border border-base-300">
    <div class="card-body p-6 gap-4">

      <!-- Digital Display Readout -->
      <div
        class="bg-neutral text-neutral-content rounded-box p-4 text-right font-mono text-3xl font-bold tracking-wider overflow-x-auto min-h-16 flex items-center justify-end shadow-inner border border-base-300/50"
        role="status"
        aria-live="polite"
        aria-label="Calculator display"
      >
        {displayValue()}
      </div>

      <!-- Keypad Grid -->
      <div class="grid grid-cols-4 gap-2">
        <!-- Row 0: Clear & Division -->
        <button class="btn btn-error col-span-3 text-lg font-bold" type="button" onclick={() => calculator.clear()}>AC</button>
        <button class="btn btn-accent text-lg font-bold" type="button" onclick={() => chooseOperation('/')}>÷</button>

        <!-- Row 1 -->
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('7')}>7</button>
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('8')}>8</button>
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('9')}>9</button>
        <button class="btn btn-accent text-lg font-bold" type="button" onclick={() => chooseOperation('*')}>×</button>

        <!-- Row 2 -->
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('4')}>4</button>
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('5')}>5</button>
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('6')}>6</button>
        <button class="btn btn-accent text-lg font-bold" type="button" onclick={() => chooseOperation('-')}>−</button>

        <!-- Row 3 -->
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('1')}>1</button>
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('2')}>2</button>
        <button class="btn btn-neutral text-lg" type="button" onclick={() => calculator.addDigit('3')}>3</button>
        <button class="btn btn-accent text-lg font-bold" type="button" onclick={() => chooseOperation('+')}>+</button>

        <!-- Row 4 -->
        <button class="btn btn-neutral col-span-2 text-lg" type="button" onclick={() => calculator.addDigit('0')}>0</button>
        <button class="btn btn-neutral text-lg font-bold" type="button" onclick={() => calculator.addDigit('.')}>.</button>
        <button class="btn btn-primary text-lg font-bold" type="button" onclick={() => calculator.evaluate()}>=</button>
      </div>

    </div>
  </div>
</div>
