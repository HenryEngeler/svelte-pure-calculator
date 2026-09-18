# svelte-pure-calculator

A lightweight, decoupled web calculator built with SvelteKit, TypeScript, Tailwind CSS v4, and DaisyUI 5.

The core goal of this project is to demonstrate a **strictly pure functional programming paradigm** for UI state management. Business logic is completely isolated from UI components, following an immutable state machine model:

$$\text{State} + \text{Action} \rightarrow \text{New State}$$

---

## Architecture & Philosophy

- **Decoupled Business Logic**: Core calculator rules live in `src/lib/calculator/` and have zero dependencies on Svelte or DOM elements.
- **Pure Functions**: State transitions (`inputDigit`, `setOperation`, `evaluate`, `clearAll`) are side-effect-free pure functions that accept the current `CalculatorState` and return a new state object without mutating existing data.
- **Strict UI Separation**: `src/routes/` handles presentation and layout exclusively. The UI triggers actions and renders state.
- **Type Safety**: Fully typed state domain and transition payloads built with TypeScript.

---

## Tech Stack

- **Framework**: [SvelteKit](https://kit.svelte.dev/) (Svelte 5)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [DaisyUI 5](https://daisyui.com/)