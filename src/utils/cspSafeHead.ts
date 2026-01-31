/**
 * CSP-Safe Head Plugin for Browser Extensions
 * 
 * Browser extensions have strict Content Security Policy that prevents inline script execution.
 * The @nuxt/ui package includes @unhead/vue which tries to inject inline scripts for head management.
 * 
 * This plugin provides a no-op head implementation that satisfies the @nuxt/ui requirement
 * without actually manipulating the DOM (which would violate CSP).
 * 
 * For browser extensions, we don't need dynamic head management since:
 * 1. Each page (popup, options, etc.) has its own HTML file with static head
 * 2. Title/meta changes aren't visible in extension popups
 */

import type { App } from 'vue'

// Create a no-op head that satisfies the interface but doesn't manipulate DOM
function createNoOpHead() {
  const entries = new Map()
  let entryCount = 0

  const head = {
    plugins: new Map(),
    dirty: false,
    resolvedOptions: {},
    hooks: {
      callHook: () => Promise.resolve(),
      addHooks: () => () => {},
      removeHooks: () => {},
      callHookParallel: () => Promise.resolve([]),
    },
    ssr: false,
    entries,
    
    headEntries() {
      return [...entries.values()]
    },
    
    use(plugin: any) {
      // No-op: don't use plugins
      return head
    },
    
    push(input: any, options?: any) {
      const id = entryCount++
      const entry = { _i: id, input, options }
      entries.set(id, entry)
      return {
        dispose() {
          entries.delete(id)
        },
        patch(newInput: any) {
          entry.input = newInput
        },
      }
    },
    
    async resolveTags() {
      return []
    },
    
    invalidate() {
      // No-op
    },
    
    install(app: App) {
      app.config.globalProperties.$unhead = head
      app.config.globalProperties.$head = head
      app.provide('usehead', head)
    },
  }

  return head
}

/**
 * Vue plugin that provides a CSP-safe head implementation
 * Must be registered BEFORE @nuxt/ui to prevent its head plugin from initializing
 */
export const cspSafeHeadPlugin = {
  install(app: App) {
    // Check if head is already provided (shouldn't happen if this is first)
    if (app._context.provides?.usehead) {
      return
    }
    
    const head = createNoOpHead()
    head.install(app)
  }
}

export default cspSafeHeadPlugin
