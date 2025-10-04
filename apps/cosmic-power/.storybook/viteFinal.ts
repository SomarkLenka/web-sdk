import type { InlineConfig } from 'vite';

export async function viteFinal(config: InlineConfig) {
  return {
    ...config,
    server: {
      ...config.server,
      fs: {
        ...config.server?.fs,
        allow: ['..'],
      },
    },
  };
}