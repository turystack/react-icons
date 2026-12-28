import { resolve } from 'node:path'

import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: {
        manifest: resolve(__dirname, 'src/manifest.ts'),
        'web/index': resolve(__dirname, 'src/web/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: (id) =>
        id === 'react' ||
        id === 'react/jsx-runtime' ||
        id.startsWith('@solar-icons/'),
      output: {
        entryFileNames: '[name].js',
        preserveModules: true,
        preserveModulesRoot: resolve(__dirname, 'src'),
      },
    },
  },
})
