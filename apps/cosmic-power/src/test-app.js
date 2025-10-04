import TestComponent from './TestComponent.svelte';

const app = new TestComponent({
  target: document.getElementById('app'),
  props: {
    name: 'Cosmic Power'
  }
});

export default app;