/**
 * Wallet Core Integration
 * This module runs ONLY in the background service worker
 * Integrates @liquality/wallet-core for wallet operations
 */

// Import dependencies (but NOT wallet-core yet - it will be loaded dynamically)
import { AES } from 'crypto-js'
import pbkdf2Lib from 'pbkdf2'
import { Buffer } from 'buffer'

// wallet-core will be loaded dynamically at runtime
let setupWallet: any = null

/**
 * Load wallet-core module dynamically (CommonJS module)
 */
async function loadWalletCore() {
  if (setupWallet) return // Already loaded
  
  try {
    console.log('[Wallet-Core] Loading @liquality/wallet-core dynamically...')
    const WalletCoreModule = await import('@liquality/wallet-core')
    setupWallet = (WalletCoreModule as any).setupWallet || (WalletCoreModule as any).default?.setupWallet
    
    if (!setupWallet) {
      console.error('[Wallet-Core] setupWallet not found in module:', WalletCoreModule)
      throw new Error('setupWallet function not found in @liquality/wallet-core')
    }
    console.log('[Wallet-Core] Successfully loaded wallet-core')
  } catch (error) {
    console.error('[Wallet-Core] Failed to load wallet-core:', error)
    throw error
  }
}

// Make Buffer globally available for crypto operations
if (typeof globalThis.Buffer === 'undefined') {
  globalThis.Buffer = Buffer
}

let walletInstance: any = null

/**
 * PBKDF2 wrapper for wallet-core
 */
async function pbkdf2(
  password: string, 
  salt: string, 
  iterations: number, 
  length: number, 
  digest: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    pbkdf2Lib.pbkdf2(password, salt, iterations, length, digest, (err, derivedKey) => {
      if (err) reject(err)
      else resolve(Buffer.from(derivedKey).toString('hex'))
    })
  })
}

/**
 * Create notification (stub for now)
 */
function createNotification(notification: any) {
  console.log('[Wallet-Core] Notification:', notification)
  // TODO: Implement chrome notifications
}

/**
 * Initialize wallet-core
 * This should be called when the background service starts
 */
export async function initializeWalletCore() {
  if (walletInstance) {
    console.log('[Wallet-Core] Already initialized')
    return walletInstance
  }

  console.log('[Wallet-Core] Initializing...')

  // Load wallet-core module dynamically first
  await loadWalletCore()

  const walletOptions = {
    crypto: {
      pbkdf2,
      async encrypt(value: string, key: string) {
        return AES.encrypt(value, key).toString()
      },
      async decrypt(value: string, key: string) {
        return AES.decrypt(value, key).toString()
      }
    },
    createNotification,
    // Ledger support will be added later
    ledgerTransportCreator: null
  }

  try {
    walletInstance = setupWallet(walletOptions)
    console.log('[Wallet-Core] Initialized successfully')
    return walletInstance
  } catch (error) {
    console.error('[Wallet-Core] Initialization failed:', error)
    throw error
  }
}

/**
 * Get the wallet-core instance
 */
export function getWalletCore() {
  if (!walletInstance) {
    throw new Error('Wallet-core not initialized. Call initializeWalletCore() first.')
  }
  return walletInstance
}

/**
 * Wallet Actions
 * These will be called from the Background broker
 */

export async function createWallet(payload: {
  key: string
  mnemonic?: string
  imported?: boolean
}) {
  const wallet = getWalletCore()
  
  console.log('[Wallet-Core] Creating wallet...', { 
    imported: payload.imported || false 
  })

  try {
    // Use wallet-core's store dispatch
    await wallet.dispatch('createWallet', {
      key: payload.key,
      mnemonic: payload.mnemonic,
      imported: payload.imported || false
    })

    console.log('[Wallet-Core] Wallet created successfully')
    
    return {
      success: true,
      walletId: wallet.state?.activeWalletId,
      network: wallet.state?.activeNetwork
    }
  } catch (error: any) {
    console.error('[Wallet-Core] Create wallet failed:', error)
    throw new Error(`Failed to create wallet: ${error.message}`)
  }
}

export async function unlockWallet(payload: { key: string }) {
  const wallet = getWalletCore()
  
  console.log('[Wallet-Core] Unlocking wallet...')

  try {
    await wallet.dispatch('unlockWallet', {
      key: payload.key
    })

    console.log('[Wallet-Core] Wallet unlocked successfully')
    
    return {
      success: true,
      walletId: wallet.state?.activeWalletId,
      unlockedAt: wallet.state?.unlockedAt
    }
  } catch (error: any) {
    console.error('[Wallet-Core] Unlock wallet failed:', error)
    throw new Error(`Failed to unlock wallet: ${error.message}`)
  }
}

export async function lockWallet() {
  const wallet = getWalletCore()
  
  console.log('[Wallet-Core] Locking wallet...')

  try {
    await wallet.dispatch('lockWallet')
    
    console.log('[Wallet-Core] Wallet locked successfully')
    
    return { success: true }
  } catch (error: any) {
    console.error('[Wallet-Core] Lock wallet failed:', error)
    throw new Error(`Failed to lock wallet: ${error.message}`)
  }
}

export async function getWalletState() {
  const wallet = getWalletCore()
  
  return {
    activeWalletId: wallet.state?.activeWalletId,
    activeNetwork: wallet.state?.activeNetwork,
    wallets: wallet.state?.wallets,
    isUnlocked: !!wallet.state?.unlockedAt
  }
}
