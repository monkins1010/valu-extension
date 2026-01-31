/**
 * Use Background Dispatch Composable
 * Provides a simple API for UI components to dispatch actions to background
 * Following the Liquality wallet pattern
 */

import { Foreground } from '@/broker/Foreground'

let foregroundBroker: Foreground | null = null

/**
 * Initialize the foreground broker
 * Should be called once during app initialization
 */
export function initializeForegroundBroker() {
  if (foregroundBroker) {
    return foregroundBroker
  }

  // Create a simple store stub for foreground
  const foregroundStore = {
    state: {},
    commit: (mutation: string, payload: any) => {
      console.log('[Foreground Store] Mutation:', mutation, payload)
    }
  }

  foregroundBroker = new Foreground(foregroundStore)
  return foregroundBroker
}

/**
 * Get the foreground broker instance
 */
function getBroker(): Foreground {
  if (!foregroundBroker) {
    return initializeForegroundBroker()
  }
  return foregroundBroker
}

/**
 * Composable for background dispatch
 */
export function useBackgroundDispatch() {
  const broker = getBroker()

  /**
   * Dispatch an action to the background service
   * @param action - Action name (e.g., 'CREATE_WALLET')
   * @param payload - Action payload
   */
  const dispatch = async (action: string, payload?: any) => {
    try {
      console.log(`[UI] Dispatching ${action} to background`, payload)
      const result = await broker.dispatch(action, payload)
      console.log(`[UI] ${action} result:`, result)
      return result
    } catch (error: any) {
      console.error(`[UI] ${action} failed:`, error)
      throw error
    }
  }

  /**
   * Create a new wallet
   */
  const createWallet = async (params: {
    key: string
    mnemonic?: string
    imported?: boolean
  }) => {
    return await dispatch('CREATE_WALLET', params)
  }

  /**
   * Unlock an existing wallet
   */
  const unlockWallet = async (key: string) => {
    return await dispatch('UNLOCK_WALLET', { key })
  }

  /**
   * Lock the wallet
   */
  const lockWallet = async () => {
    return await dispatch('LOCK_WALLET')
  }

  /**
   * Get wallet state
   */
  const getWalletState = async () => {
    return await dispatch('GET_WALLET_STATE')
  }

  /**
   * Wait for broker to be ready
   */
  const waitForReady = async () => {
    return await broker.waitForReady()
  }

  return {
    dispatch,
    createWallet,
    unlockWallet,
    lockWallet,
    getWalletState,
    waitForReady
  }
}
