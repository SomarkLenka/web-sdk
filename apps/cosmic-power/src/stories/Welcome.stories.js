import Welcome from './Welcome.stories.svelte';

export const Default = () => Welcome;

export const CustomName = () => ({
  Component: Welcome,
  props: {
    name: 'Stake Engine'
  }
});