<script>
	import { Meta, Story } from '@storybook/addon-svelte-csf';
	let count = 0;
</script>

<Meta title="Test/SimpleSvelte" />

<Story name="Basic">
	<div>
		<h1>Simple Svelte Test Story</h1>
		<p>Count: {count}</p>
		<button on:click={() => count++}>Increment</button>
	</div>
</Story>