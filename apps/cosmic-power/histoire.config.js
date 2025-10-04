import { defineConfig } from 'histoire'
import { HstSvelte } from '@histoire/plugin-svelte'

export default defineConfig({
  plugins: [
    HstSvelte(),
  ],
  setupFile: false,
  tree: {
    groups: [
      {
        id: 'top',
        title: '',
      },
    ],
  },
  vite: {
    server: {
      port: 6006,
    },
  },
})