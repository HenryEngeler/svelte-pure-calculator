<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/navbar.svelte';

  let { children } = $props();
</script>

<div class="min-h-screen bg-base-100 text-base-content flex flex-col justify-between">
  <Navbar />

  <main class="flex-1 flex flex-col">
    {@render children()}
  </main>

  <footer class="footer footer-center p-4 bg-base-200 border-t border-base-300 text-base-content/60 text-xs font-mono">
    <aside>
      <p>Built with SvelteKit & DaisyUI — Strictly Decoupled Engine Architecture</p>
    </aside>
  </footer>
</div>
