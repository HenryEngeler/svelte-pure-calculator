<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<header class="navbar bg-base-200 border-b border-base-300 px-6">
  <div class="flex-1">
    <a href={resolve('/')} class="font-mono text-lg font-bold tracking-tight text-primary">
      svelte-pure-calculator
    </a>
  </div>
  <div class="flex-none gap-2">
    <a href={resolve('/calculator')} class="btn btn-ghost btn-sm">Calculator</a>
    <span class="badge badge-neutral font-mono text-xs">v1.0.0</span>
  </div>
</header>
