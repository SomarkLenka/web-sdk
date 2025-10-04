import PlainComponent from './PlainComponent.svelte';

export default {
  title: 'Test/PlainComponent',
  component: PlainComponent,
};

export const Default = {
  args: {
    name: 'Storybook'
  }
};

export const CustomName = {
  args: {
    name: 'Custom'
  }
};