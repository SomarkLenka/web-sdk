import LinesDemo from './LinesDemo.svelte';

export const Default = () => LinesDemo;

export const CustomTitle = () => ({
  Component: LinesDemo,
  props: {
    title: 'Lucky Lines'
  }
});

export const MegaWin = () => ({
  Component: LinesDemo,
  props: {
    title: '🎰 MEGA LINES 🎰'
  }
});