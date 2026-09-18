<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/navbar.svelte';
  import Footer from '$lib/components/footer.svelte';

  let { children } = $props();
</script>

<div class="min-h-screen bg-base-100 text-base-content flex flex-col justify-between">
  <Navbar />

  <main class="flex-1 flex flex-col">
    {@render children()}
  </main>

  <Footer />
</div>
