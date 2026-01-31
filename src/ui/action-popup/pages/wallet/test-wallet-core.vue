<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBackgroundDispatch } from '@/composables/useBackgroundDispatch'

// Wallet-core state
const walletCoreStatus = ref<string>('Not tested')
const walletCoreLoading = ref(false)
const walletCoreError = ref<string | null>(null)
const walletCoreResult = ref<any>(null)
const testPassword = ref<string>('test-password-123')
const testMnemonic = ref<string>('')

const { createWallet, unlockWallet, lockWallet, getWalletState, waitForReady } = useBackgroundDispatch()

onMounted(async () => {
  try {
    // Wait for broker to be ready
    await waitForReady()
    walletCoreStatus.value = 'Broker connected'
  } catch (error: any) {
    walletCoreStatus.value = `Broker connection failed: ${error.message}`
  }
})

async function testCreateWallet() {
  walletCoreLoading.value = true
  walletCoreError.value = null
  walletCoreResult.value = null
  
  try {
    console.log('[Test] Creating wallet with password:', testPassword.value.substring(0, 4) + '***')
    
    const params: any = {
      key: testPassword.value,
      imported: false
    }
    
    // If mnemonic is provided, use it (imported wallet)
    if (testMnemonic.value.trim()) {
      params.mnemonic = testMnemonic.value.trim()
      params.imported = true
    }
    
    const result = await createWallet(params)
    
    walletCoreResult.value = result
    walletCoreStatus.value = 'Wallet created successfully!'
    console.log('[Test] Create wallet result:', result)
  } catch (error: any) {
    walletCoreError.value = error.message || 'Failed to create wallet'
    walletCoreStatus.value = 'Failed to create wallet'
    console.error('[Test] Create wallet error:', error)
  } finally {
    walletCoreLoading.value = false
  }
}

async function testUnlockWallet() {
  walletCoreLoading.value = true
  walletCoreError.value = null
  walletCoreResult.value = null
  
  try {
    console.log('[Test] Unlocking wallet...')
    
    const result = await unlockWallet(testPassword.value)
    
    walletCoreResult.value = result
    walletCoreStatus.value = 'Wallet unlocked successfully!'
    console.log('[Test] Unlock wallet result:', result)
  } catch (error: any) {
    walletCoreError.value = error.message || 'Failed to unlock wallet'
    walletCoreStatus.value = 'Failed to unlock wallet'
    console.error('[Test] Unlock wallet error:', error)
  } finally {
    walletCoreLoading.value = false
  }
}

async function testLockWallet() {
  walletCoreLoading.value = true
  walletCoreError.value = null
  walletCoreResult.value = null
  
  try {
    console.log('[Test] Locking wallet...')
    
    const result = await lockWallet()
    
    walletCoreResult.value = result
    walletCoreStatus.value = 'Wallet locked successfully!'
    console.log('[Test] Lock wallet result:', result)
  } catch (error: any) {
    walletCoreError.value = error.message || 'Failed to lock wallet'
    walletCoreStatus.value = 'Failed to lock wallet'
    console.error('[Test] Lock wallet error:', error)
  } finally {
    walletCoreLoading.value = false
  }
}

async function testGetWalletState() {
  walletCoreLoading.value = true
  walletCoreError.value = null
  walletCoreResult.value = null
  
  try {
    console.log('[Test] Getting wallet state...')
    
    const result = await getWalletState()
    
    walletCoreResult.value = result
    walletCoreStatus.value = 'Got wallet state'
    console.log('[Test] Wallet state:', result)
  } catch (error: any) {
    walletCoreError.value = error.message || 'Failed to get wallet state'
    walletCoreStatus.value = 'Failed to get wallet state'
    console.error('[Test] Get wallet state error:', error)
  } finally {
    walletCoreLoading.value = false
  }
}
</script>

<template>
  <div class="test-modules-page p-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <div class="mb-4">
      <button 
        @click="$router.back()" 
        class="flex items-center gap-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
      >
        <span>←</span>
        <span>Back</span>
      </button>
    </div>

    <h1 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Test Wallet-Core Integration</h1>
    
    <div class="space-y-6">
      <!-- Status Section -->
      <div class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
        <h2 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Connection Status</h2>
        <div 
          :class="[
            'p-3 rounded-lg',
            walletCoreError ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200' :
            walletCoreStatus.includes('successfully') ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' :
            'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
          ]"
        >
          {{ walletCoreStatus }}
        </div>
        <div v-if="walletCoreError" class="mt-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded text-sm">
          <strong>Error:</strong> {{ walletCoreError }}
        </div>
      </div>

      <!-- Test Password Input -->
      <div class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
        <h2 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Test Credentials</h2>
        <div class="space-y-3">
          <div>
            <label class="block text-sm font-medium mb-1 text-gray-800 dark:text-gray-200">Password (for encryption)</label>
            <input
              v-model="testPassword"
              type="password"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="Enter test password"
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1 text-gray-800 dark:text-gray-200">
              Mnemonic (optional - leave empty to generate new)
            </label>
            <textarea
              v-model="testMnemonic"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-700 font-mono text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="word1 word2 word3 ... (12 or 24 words)"
              rows="3"
            />
            <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Leave empty to generate a new mnemonic. Enter existing mnemonic to import a wallet.
            </p>
          </div>
        </div>
      </div>

      <!-- Wallet Operations -->
      <div class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
        <h2 class="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Wallet Operations</h2>
        <div class="grid gap-3">
          <button
            @click="testCreateWallet"
            :disabled="walletCoreLoading || !testPassword"
            class="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {{ walletCoreLoading ? 'Processing...' : '1. Create Wallet' }}
          </button>
          
          <button
            @click="testUnlockWallet"
            :disabled="walletCoreLoading || !testPassword"
            class="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {{ walletCoreLoading ? 'Processing...' : '2. Unlock Wallet' }}
          </button>
          
          <button
            @click="testGetWalletState"
            :disabled="walletCoreLoading"
            class="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {{ walletCoreLoading ? 'Processing...' : '3. Get Wallet State' }}
          </button>
          
          <button
            @click="testLockWallet"
            :disabled="walletCoreLoading"
            class="px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            {{ walletCoreLoading ? 'Processing...' : '4. Lock Wallet' }}
          </button>
        </div>
      </div>

      <!-- Results Section -->
      <div v-if="walletCoreResult" class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
        <h2 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Last Operation Result</h2>
        <pre class="bg-white dark:bg-gray-700 p-4 rounded-lg overflow-x-auto text-sm text-gray-900 dark:text-green-300 border border-gray-200 dark:border-gray-600">{{ JSON.stringify(walletCoreResult, null, 2) }}</pre>
      </div>

      <!-- Instructions -->
      <div class="border border-blue-300 dark:border-blue-700 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/30">
        <h3 class="font-semibold mb-2 text-blue-900 dark:text-blue-100">Testing Instructions</h3>
        <ol class="list-decimal list-inside space-y-1 text-sm text-blue-800 dark:text-blue-200">
          <li>Enter a test password above</li>
          <li>Click "Create Wallet" to create a new wallet (or provide mnemonic to import)</li>
          <li>Click "Get Wallet State" to see the current wallet state</li>
          <li>Click "Lock Wallet" to lock the wallet</li>
          <li>Click "Unlock Wallet" to unlock with the same password</li>
        </ol>
        <div class="mt-3 p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded border border-yellow-300 dark:border-yellow-700">
          <p class="text-sm font-medium text-yellow-900 dark:text-yellow-100">⚠️ Important:</p>
          <p class="text-sm text-yellow-800 dark:text-yellow-200">This tests the background service communication with wallet-core. Wallet-core runs only in the background service worker, not in the UI, to avoid CommonJS bundle issues.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.test-modules-page {
  max-width: 100%;
  overflow-y: auto;
  max-height: 540px;
}
</style>
