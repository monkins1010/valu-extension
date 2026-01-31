// Valu Wallet - Background Service Worker
// Handles extension lifecycle, messaging, and wallet operations

// Load polyfills first (before any other imports)
import './polyfills'

import { Background } from '@/broker/Background'
import { initializeWalletCore, createWallet, unlockWallet, lockWallet, getWalletState } from './wallet-core'

// Initialize wallet-core on startup
console.log('[Background] Initializing Valu Wallet background service...')

// Async initialization
;(async () => {
  try {
    // Initialize wallet-core (only runs in background, has access to Node.js modules)
    await initializeWalletCore()
    console.log('[Background] Wallet-core initialized')
  } catch (error) {
    console.error('[Background] Failed to initialize wallet-core:', error)
  }
})()

// Create a simple store for the background broker
// This will be replaced with proper Pinia integration later
const backgroundStore = {
  state: {},
  dispatch: async (action: string, payload: any) => {
    console.log('[Background Store] Action:', action, payload)
    
    switch (action) {
      case 'CREATE_WALLET':
        return await createWallet(payload)
      
      case 'UNLOCK_WALLET':
        return await unlockWallet(payload)
      
      case 'LOCK_WALLET':
        return await lockWallet()
      
      case 'GET_WALLET_STATE':
        return await getWalletState()
      
      default:
        throw new Error(`Unknown action: ${action}`)
    }
  }
}

// Initialize Background broker
const broker = new Background(backgroundStore)
console.log('[Background] Broker initialized')

chrome.runtime.onInstalled.addListener(async (opt) => {
  // Check if reason is install or update
  if (opt.reason === "install") {
    // Open setup page on first install
    chrome.tabs.create({
      active: true,
      url: chrome.runtime.getURL("src/ui/setup/index.html"),
    })
    return
  }

  if (opt.reason === "update") {
    // Open setup page with update flag
    chrome.tabs.create({
      active: true,
      url: chrome.runtime.getURL("src/ui/setup/index.html?type=update"),
    })
    return
  }
})

// Handle external messages from websites (deep link requests)
chrome.runtime.onMessageExternal.addListener(
  (message, sender, sendResponse) => {
    console.log("External message received:", message, "from:", sender)

    if (message.type === "VALU_REQUEST") {
      // Store the pending request in storage
      chrome.storage.local.set({
        pendingRequest: {
          ...message.data,
          origin: sender.origin,
          timestamp: Date.now(),
        },
      }).then(() => {
        console.log("Pending request stored:", message.data)
        
        // Open the normal extension popup
        chrome.action.openPopup().catch((err) => {
          console.log("Could not open popup automatically:", err)
          // Fallback: Set a badge to indicate pending request
          chrome.action.setBadgeText({ text: "1" })
          chrome.action.setBadgeBackgroundColor({ color: "#22c55e" })
        })
        sendResponse({ success: true, message: "Request received" })
      })
      return true
    }

    if (message.type === "VALU_PING") {
      // Simple ping to check if extension is installed
      sendResponse({ success: true, installed: true, version: "0.0.1" })
      return true
    }

    sendResponse({ success: false, error: "Unknown message type" })
    return true
  }
)

// Handle internal messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Internal message received:", message, "from:", sender)

  if (message.type === "OPEN_REQUEST_PAGE") {
    // Store the request in storage
    void chrome.storage.local.set({
      pendingRequest: {
        ...message.data,
        timestamp: Date.now(),
      },
    }).then(() => {
      // Open the normal extension popup
      void chrome.action.openPopup().catch((err) => {
        console.log("Could not open popup automatically:", err)
        void chrome.action.setBadgeText({ text: "1" })
        void chrome.action.setBadgeBackgroundColor({ color: "#22c55e" })
      })
      sendResponse({ success: true })
    })
    return true
  }

  if (message.type === "CLEAR_PENDING_REQUEST") {
    void chrome.storage.local.remove("pendingRequest").then(() => {
      void chrome.action.setBadgeText({ text: "" })
      sendResponse({ success: true })
    })
    return true
  }

  return false
})

self.onerror = function (message, source, lineno, colno, error) {
  console.info("Error: " + message)
  console.info("Source: " + source)
  console.info("Line: " + lineno)
  console.info("Column: " + colno)
  console.info("Error object: " + error)
}

console.info("hello world from background")

export {}
