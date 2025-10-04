<script>
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  
  // Redirect to demo page since we don't have backend
  onMount(() => {
    goto('/demo');
  });
</script>

<div style="display: flex; justify-content: center; align-items: center; height: 100vh; background: #1a1a3e; color: white;">
  <p>Redirecting to demo...</p>
</div>