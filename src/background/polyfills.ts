/**
 * Polyfills for Node.js modules in browser environment
 * This is loaded only in the background service worker
 */

import { Buffer } from 'buffer'
import process from 'process/browser'
import EventEmitter from 'events'

// Make Node.js globals available
if (typeof globalThis.Buffer === 'undefined') {
  globalThis.Buffer = Buffer
}

if (typeof globalThis.process === 'undefined') {
  globalThis.process = process
}

if (typeof globalThis.global === 'undefined') {
  globalThis.global = globalThis
}

// Polyfill document for service worker context (Vue 2/Vuex and Vite preload helper may reference it)
// This is a more complete stub that handles appendChild calls from Vite's preload helper
if (typeof globalThis.document === 'undefined') {
  // Create mock element factory
  const createMockElement = () => ({
    appendChild: () => {},
    removeChild: () => {},
    insertBefore: () => {},
    setAttribute: () => {},
    getAttribute: () => null,
    hasAttribute: () => false,
    removeAttribute: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
    classList: {
      add: () => {},
      remove: () => {},
      contains: () => false,
      toggle: () => false,
    },
    style: {},
    children: [],
    childNodes: [],
    parentNode: null,
    parentElement: null,
    nextSibling: null,
    previousSibling: null,
    textContent: '',
    innerHTML: '',
    outerHTML: '',
    tagName: 'DIV',
    nodeName: 'DIV',
    nodeType: 1,
  })

  const mockHead = createMockElement()
  const mockBody = createMockElement()
  const mockDocumentElement = createMockElement()

  ;(globalThis as any).document = {
    // Element creation
    createElement: (tag: string) => {
      const el = createMockElement()
      el.tagName = tag.toUpperCase()
      el.nodeName = tag.toUpperCase()
      // Handle link elements for CSS preloading
      if (tag === 'link') {
        (el as any).onload = null
        ;(el as any).onerror = null
        // Simulate async load completion
        setTimeout(() => {
          if ((el as any).onload) (el as any).onload()
        }, 0)
      }
      return el
    },
    createTextNode: () => createMockElement(),
    createDocumentFragment: () => createMockElement(),
    
    // Query methods
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    getElementsByTagName: () => [],
    getElementsByClassName: () => [],
    
    // Document structure - these need to be actual objects, not null
    head: mockHead,
    body: mockBody,
    documentElement: mockDocumentElement,
    
    // Events
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
    
    // Other properties
    readyState: 'complete',
    visibilityState: 'visible',
    hidden: false,
    cookie: '',
    domain: '',
    referrer: '',
    title: '',
    URL: '',
    baseURI: '',
    characterSet: 'UTF-8',
    contentType: 'text/html',
  }
}

// Polyfill window for service worker context
if (typeof globalThis.window === 'undefined') {
  (globalThis as any).window = globalThis
}

// Export for use in other modules
export { Buffer, process, EventEmitter }
