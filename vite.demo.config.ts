import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REAL = fileURLToPath(new URL('./src/lib/supabase.ts', import.meta.url))
const MOCK = fileURLToPath(new URL('./src/preview/mockSupabase.ts', import.meta.url))

/**
 * Swaps the Supabase client for the in-memory mock.
 *
 * A `resolve.alias` entry cannot do this: aliases match the raw import
 * specifier, and the client is imported as `../lib/supabase` from one file
 * and `./supabase` from another. Resolving first and comparing the final
 * path catches every spelling.
 */
function mockSupabase(): Plugin {
  return {
    name: 'elderassist:mock-supabase',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (source.includes('preview/mockSupabase')) return null
      const resolved = await this.resolve(source, importer, {
        ...options,
        skipSelf: true,
      })
      if (!resolved) return null
      if (path.normalize(resolved.id.split('?')[0]) === path.normalize(REAL)) {
        return MOCK
      }
      return null
    },
  }
}

/**
 * Builds a single self-contained HTML file of the whole product, backed by
 * that mock, for sharing as a clickable demo. The real application build
 * (vite.config.ts) is untouched.
 */
export default defineConfig({
  plugins: [mockSupabase(), react(), tailwindcss()],
  build: {
    outDir: 'dist-demo',
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    rollupOptions: {
      input: fileURLToPath(new URL('./demo.html', import.meta.url)),
      output: { inlineDynamicImports: true },
    },
  },
})
