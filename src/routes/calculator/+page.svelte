<script lang="ts">
  // Temporary UI-only state (we will connect $lib/calculator later)
  let displayValue = $state('0');
</script>

<div class="min-h-screen bg-base-100 text-base-content flex flex-col justify-between">
  <!-- Top Navigation Bar -->
  <header class="navbar bg-base-200 border-b border-base-300 px-6">
    <div class="flex-1">
      <a href="/" class="btn btn-ghost text-sm font-mono gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Home
      </a>
    </div>
    <div class="flex-none">
      <span class="badge badge-neutral font-mono text-xs">Pure Functional Engine</span>
    </div>
  </header>

  <!-- Calculator UI Container -->
  <main class="flex-1 flex items-center justify-center p-4">
    <div class="card bg-base-200 w-80 shadow-2xl border border-base-300">
      <div class="card-body p-6 gap-4">

        <!-- Digital Display Readout -->
        <div class="bg-neutral text-neutral-content rounded-box p-4 text-right font-mono text-3xl font-bold tracking-wider overflow-x-auto min-h-16 flex items-center justify-end shadow-inner border border-base-300/50">
          {displayValue}
        </div>

        <!-- Keypad Grid -->
        <div class="grid grid-cols-4 gap-2">
          <!-- Row 0: Clear & Division -->
          <button class="btn btn-error col-span-3 text-lg font-bold">AC</button>
          <button class="btn btn-accent text-lg font-bold">÷</button>

          <!-- Row 1 -->
          <button class="btn btn-neutral text-lg">7</button>
          <button class="btn btn-neutral text-lg">8</button>
          <button class="btn btn-neutral text-lg">9</button>
          <button class="btn btn-accent text-lg font-bold">×</button>

          <!-- Row 2 -->
          <button class="btn btn-neutral text-lg">4</button>
          <button class="btn btn-neutral text-lg">5</button>
          <button class="btn btn-neutral text-lg">6</button>
          <button class="btn btn-accent text-lg font-bold">−</button>

          <!-- Row 3 -->
          <button class="btn btn-neutral text-lg">1</button>
          <button class="btn btn-neutral text-lg">2</button>
          <button class="btn btn-neutral text-lg">3</button>
          <button class="btn btn-accent text-lg font-bold">+</button>

          <!-- Row 4 -->
          <button class="btn btn-neutral col-span-2 text-lg">0</button>
          <button class="btn btn-neutral text-lg font-bold">.</button>
          <button class="btn btn-primary text-lg font-bold">=</button>
        </div>

      </div>
    </div>
  </main>

  <!-- Footer -->
  <footer class="footer footer-center p-4 bg-base-200 border-t border-base-300 text-base-content/60 text-xs font-mono">
    <aside>
      <p>svelte-pure-calculator — Svelte 5 + DaisyUI 5</p>
    </aside>
  </footer>
</div>
