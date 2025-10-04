import type { InlineConfig } from 'vite';

const viteFinal = async (config: InlineConfig) => {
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
};

export default viteFinal;