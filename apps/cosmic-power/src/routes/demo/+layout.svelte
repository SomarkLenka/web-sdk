<script>
  import { type Snippet } from 'svelte';
  
  type Props = { children: Snippet };
  const props: Props = $props();
</script>

<!-- Simple layout without authentication for demo -->
{@render props.children()}