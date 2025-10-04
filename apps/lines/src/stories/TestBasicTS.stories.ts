import type { Meta, StoryObj } from '@storybook/svelte';

const meta = {
  title: 'Test/BasicTS',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => ({
    template: '<div><h1>TypeScript Test Story</h1><p>Testing TS stories</p></div>',
  }),
};