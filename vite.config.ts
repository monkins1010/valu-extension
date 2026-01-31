import fs from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"
import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import vueDevTools from "vite-plugin-vue-devtools"
import VueRouter from "unplugin-vue-router/vite"
import TurboConsole from "unplugin-turbo-console/vite"
import VueI18nPlugin from "@intlify/unplugin-vue-i18n/vite"
import ui from "@nuxt/ui/vite"
import { nodePolyfills } from "vite-plugin-node-polyfills"
import "dotenv/config"

// @ts-expect-error commonjs module
import { define, raw } from "./define.config.mjs"
import { dirname, relative, resolve } from "node:path"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const IS_DEV = process.env.NODE_ENV === "development"
const PORT = Number(process.env.PORT) || 3303

const getImmediateDirectories = (path: string) =>
  fs
    .readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)

export default defineConfig({
  base: IS_DEV ? `/` : "",

  build: {
    watch: IS_DEV ? {} : undefined,
    sourcemap: IS_DEV ? "inline" : false,
    rollupOptions: {
      input: {
        setup: resolve(__dirname, "src/ui/setup/index.html"),
      },
      external: (id) => {
        // Only externalize Node.js built-ins that can't be bundled
        if (id === 'zlib' || id === 'vm') return true
        return false
      },
    },
    commonjsOptions: {
      include: [/wallet-core/, /chainify/, /cryptoassets/, /error-parser/, /node_modules/],
      transformMixedEsModules: true,
    },
    terserOptions: {
      mangle: false,
    },
  },

  define: {
    ...define,
    global: 'globalThis',
  },

  // legacy: {
  //   // ⚠️ SECURITY RISK: Allows WebSockets to connect to the vite server without a token check ⚠️
  //   // See https://github.com/crxjs/chrome-extension-tools/issues/971 for more info
  //   // The linked issue gives a potential fix that @crxjs/vite-plugin could implement
  //   skipWebSocketTokenCheck: true,
  // },

  optimizeDeps: {
    include: [
      'vue',
      '@vueuse/core',
      'webextension-polyfills',
      '@chainify/client',
      '@chainify/verus',
      '@chainify/types',
      '@chainify/utils',
      '@chainify/errors',
      '@chainify/logger',
      '@liquality/wallet-core',
      '@liquality/error-parser',
      '@liquality/cryptoassets',
      'crypto-js',
      'pbkdf2',
      'lodash-es',
    ],
    exclude: ['vue-demi'],
    esbuildOptions: {
      define: {
        global: 'globalThis'
      }
    }
  },

  plugins: [
    // Node.js polyfills for browser compatibility
    nodePolyfills({
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
      protocolImports: true,
    }),

    {
      name: "ensure-output-dir",
      buildStart() {
        ;["dist/chrome", "dist/firefox"].forEach((dir) => {
          if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
        })
      },
    },

    vueDevTools(),

    VueI18nPlugin({
      include: "src/locales/**",
      globalSFCScope: true,
      compositionOnly: true,
    }),

    VueRouter({
      dts: "src/types/typed-router.d.ts",
      routesFolder: getImmediateDirectories("src/ui").map((dir) => ({
        src: `src/ui/${dir}/pages`,
        path: `${dir}/`,
      })),
    }),

    vue(),

    ui({
      autoImport: {
        imports: [
          "vue",
          "vue-router",
          "pinia",
          "@vueuse/core",
          { "vue-router/auto": ["definePage"] },
          { "vue-i18n": ["useI18n", "t"] },
          {
            "webextension-polyfill": [["=", "browser"]],
          },
        ],
        dts: "src/types/auto-imports.d.ts",
        dirs: ["src/composables/**", "src/stores/**", "src/utils/**"],
        vueTemplate: true,
        viteOptimizeDeps: true,
        eslintrc: {
          enabled: true,
          filepath: "src/types/.eslintrc-auto-import.json",
        },
      },
      components: {
        dirs: ["src/components"],
        dts: "src/types/components.d.ts",
        directoryAsNamespace: true,
        globalNamespaces: ["account", "state"],
      },
      ui: {
        colors: {
          primary: "green",
          neutral: "slate",
        },
      },
    }),

    TurboConsole(),

    {
      name: "html-define-plugin",
      enforce: "post",
      transformIndexHtml(html) {
        return html.replace(
          /%+\s*(\w+)\s*%+/g,
          (_, key) => raw[key] ?? `%${key}%`,
        )
      },
    },

    // rewrite assets to use relative path
    {
      name: "assets-rewrite",
      enforce: "post",
      apply: "build",
      transformIndexHtml(html, { path }) {
        return html.replace(
          /"\/assets\//g,
          `"${relative(dirname(path), "/assets")}/`,
        )
      },
    },
  ],

  resolve: {
    alias: {
      "~": fileURLToPath(new URL(".", import.meta.url)),
      "@": fileURLToPath(new URL("src", import.meta.url)),
      src: fileURLToPath(new URL("src", import.meta.url)),
      zlib: 'browserify-zlib',
      
      // Polyfill shims - ensure these resolve from valu-extension's node_modules
      'vite-plugin-node-polyfills/shims/buffer': path.resolve(__dirname, 'node_modules/vite-plugin-node-polyfills/shims/buffer'),
      'vite-plugin-node-polyfills/shims/global': path.resolve(__dirname, 'node_modules/vite-plugin-node-polyfills/shims/global'),
      'vite-plugin-node-polyfills/shims/process': path.resolve(__dirname, 'node_modules/vite-plugin-node-polyfills/shims/process'),
      
      // @chainify packages - resolve to local workspace (point to package root for deep imports)
      '@chainify/bitcoin': path.resolve(__dirname, '../chainify/packages/bitcoin'),
      '@chainify/bitcoin-ledger': path.resolve(__dirname, '../chainify/packages/bitcoin-ledger'),
      '@chainify/client': path.resolve(__dirname, '../chainify/packages/client'),
      '@chainify/errors': path.resolve(__dirname, '../chainify/packages/errors'),
      '@chainify/evm': path.resolve(__dirname, '../chainify/packages/evm'),
      '@chainify/evm-contracts': path.resolve(__dirname, '../chainify/packages/evm-contracts'),
      '@chainify/evm-ledger': path.resolve(__dirname, '../chainify/packages/evm-ledger'),
      '@chainify/hw-ledger': path.resolve(__dirname, '../chainify/packages/hw-ledger'),
      '@chainify/logger': path.resolve(__dirname, '../chainify/packages/logger'),
      '@chainify/near': path.resolve(__dirname, '../chainify/packages/near'),
      '@chainify/solana': path.resolve(__dirname, '../chainify/packages/solana'),
      '@chainify/terra': path.resolve(__dirname, '../chainify/packages/terra'),
      '@chainify/types': path.resolve(__dirname, '../chainify/packages/types'),
      '@chainify/utils': path.resolve(__dirname, '../chainify/packages/utils'),
      '@chainify/verus': path.resolve(__dirname, '../chainify/packages/verus'),
      
      // @liquality packages - resolve to local workspace (point to package root for deep imports)
      '@liquality/wallet-core': path.resolve(__dirname, '../wallet-core/packages/wallet-core'),
      '@liquality/cryptoassets': path.resolve(__dirname, '../wallet-core/packages/cryptoassets'),
      '@liquality/error-parser': path.resolve(__dirname, '../wallet-core/packages/error-parser'),
    },
    // Force resolution of polyfills and common packages from valu-extension's node_modules
    dedupe: [
      'buffer',
      'process',
      'events',
      'stream',
      'assert',
      'util',
      'crypto',
      'vue',
      'vue-i18n',
      'vite-plugin-node-polyfills',
    ],
  },

  // server: {
  //   port: PORT,
  //   hmr: {
  //     host: "localhost",
  //     overlay: false,
  //   },
  //   origin: `http://localhost:${PORT}`,
  //   cors: {
  //     origin: [
  //       // ⚠️ SECURITY RISK: Allows any chrome-extension to access the vite server ⚠️
  //       // See https://github.com/crxjs/chrome-extension-tools/issues/971 for more info
  //       // I don't believe that the linked issue mentions a potential solution
  //       "chrome-extension://",
  //     ],
  //   },
  // },
})
