/**
 * Chainify Composable - UI Layer
 * 
 * Provides a Vue composable for communicating with the chainify service
 * running in the background service worker. Uses chrome.runtime messaging.
 */

import { ref } from 'vue'
import type { ChainifyMessage, ChainifyResponse } from '@/background/chainify-service'

/**
 * Generate unique request ID for tracking async responses
 */
function generateRequestId(): string {
  return `chainify-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Send message to background service worker and wait for response
 */
async function sendChainifyMessage<T = unknown>(
  type: ChainifyMessage['type'],
  payload?: unknown
): Promise<T> {
  const requestId = generateRequestId()
  
  return new Promise((resolve, reject) => {
    const message: ChainifyMessage = {
      type,
      payload,
      requestId
    }
    
    console.info('[useChainify] Sending message:', message)
    
    chrome.runtime.sendMessage(message, (response: ChainifyResponse) => {
      if (!response) {
        reject(new Error('No response from background service'))
        return
      }
      
      console.info('[useChainify] Received response:', response)
      
      if (response.success) {
        resolve(response.data as T)
      } else {
        reject(new Error(response.error || 'Unknown error'))
      }
    })
  })
}

/**
 * Vue composable for chainify operations
 */
export function useChainify() {
  const loading = ref(false)
  const error = ref<string | null>(null)
  
  /**
   * Get Verus network configurations
   */
  async function getVerusNetworks() {
    loading.value = true
    error.value = null
    
    try {
      const networks = await sendChainifyMessage('CHAINIFY_GET_NETWORKS')
      return networks
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
      throw err
    } finally {
      loading.value = false
    }
  }
  
  /**
   * Run Verus integration test
   */
  async function testVerusIntegration() {
    loading.value = true
    error.value = null
    
    try {
      const result = await sendChainifyMessage('CHAINIFY_TEST_VERUS')
      return result
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
      throw err
    } finally {
      loading.value = false
    }
  }
  
  /**
   * Create a Verus client
   */
  async function createVerusClient(network: 'testnet' | 'mainnet' = 'testnet') {
    loading.value = true
    error.value = null
    
    try {
      const client = await sendChainifyMessage('CHAINIFY_CREATE_CLIENT', { network })
      return client
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
      throw err
    } finally {
      loading.value = false
    }
  }
  
  /**
   * Get address from private key (WIF format)
   */
  async function getAddressFromPrivateKey(privateKey: string, network: 'testnet' | 'mainnet' = 'testnet') {
    loading.value = true
    error.value = null
    
    try {
      const result = await sendChainifyMessage('CHAINIFY_GET_ADDRESS_FROM_PRIVATE_KEY', { privateKey, network })
      return result
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
      throw err
    } finally {
      loading.value = false
    }
  }
  
  return {
    loading,
    error,
    getVerusNetworks,
    testVerusIntegration,
    createVerusClient,
    getAddressFromPrivateKey,
    // Add more methods as needed:
    // getAddress,
    // getBalance,
    // sendTransaction,
  }
}
