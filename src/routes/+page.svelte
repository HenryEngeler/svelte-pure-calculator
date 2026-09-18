<script lang="ts">
  // Welcome / Hero page layout
</script>

<div class="min-h-screen bg-base-100 text-base-content flex flex-col justify-between">
  <!-- Navbar Header -->


  <!-- Hero Main Body -->
  <main class="hero flex-1 py-12 px-4">
    <div class="hero-content text-center max-w-xl">
      <div class="space-y-6">

        <!-- Tech Stack Badges -->
        <div class="flex flex-wrap justify-center gap-2">
          <span class="badge badge-primary badge-outline font-semibold">Svelte 5</span>
          <span class="badge badge-secondary badge-outline font-semibold">TypeScript</span>
          <span class="badge badge-accent badge-outline font-semibold">Tailwind v4</span>
          <span class="badge badge-neutral badge-outline font-semibold">DaisyUI 5</span>
        </div>

        <!-- Main Title & Tagline -->
        <div class="space-y-3">
          <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Pure Calculator
          </h1>
          <p class="text-base-content/70 text-base sm:text-lg">
            A minimalist web calculator powered by an immutable, pure functional state machine engine.
          </p>
        </div>

        <!-- Architecture Formula Mockup -->
        <div class="mockup-code text-left text-sm shadow-xl bg-neutral text-neutral-content border border-base-300">
          <pre data-prefix="$"><code>// Immutable State Machine Paradigm</code></pre>
          <pre data-prefix=">" class="text-success"><code>State + Action &rarr; New State</code></pre>
          <pre data-prefix="i" class="text-info"><code>Pure side-effect-free logic</code></pre>
        </div>

        <!-- Primary Call to Action -->
        <div class="pt-2">
          <a href="/calculator" class="btn btn-primary btn-lg w-full shadow-lg group">
            Launch Calculator
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

      </div>
    </div>
  </main>

  <!-- Footer -->
  <footer class="footer footer-center p-4 bg-base-200 border-t border-base-300 text-base-content/60 text-xs font-mono">
    <aside>
      <p>Built with SvelteKit & DaisyUI — Strictly Decoupled Engine Architecture</p>
    </aside>
  </footer>
</div>
