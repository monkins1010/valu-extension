/**
 * Wallet store - Core state management for the Liquality wallet
 * Migrated from Vue 2 Vuex to Vue 3 Pinia
 */

// Session timeout in milliseconds (24 hours)
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000

export const useWalletStore = defineStore("wallet", () => {
  // Browser storage for persistent wallet state
  const { data: walletData, promise: storageReady } = useBrowserLocalStorage<{
    keyUpdatedAt: number | null
    termsAcceptedAt: number | null
    unlockedAt: number | null
    sessionHash: string | null
    activeNetwork: "mainnet" | "testnet"
    activeWalletId: string | null
  }>("liquality-wallet", {
    keyUpdatedAt: null,
    termsAcceptedAt: null,
    unlockedAt: null,
    sessionHash: null,
    activeNetwork: "mainnet",
    activeWalletId: null,
  })

  // Track if storage has been loaded
  const isReady = ref(false)
  storageReady.then(() => {
    console.log("[WalletStore] Storage loaded:", JSON.stringify(walletData.value))
    isReady.value = true
  })

  // Derived state
  const isWalletCreated = computed(() => {
    const created = !!walletData.value.keyUpdatedAt
    console.log("[WalletStore] isWalletCreated check:", created, "keyUpdatedAt:", walletData.value.keyUpdatedAt)
    return created
  })
  
  // Check if session is still valid (within timeout period)
  const isUnlocked = computed(() => {
    if (!walletData.value.unlockedAt || !walletData.value.sessionHash) {
      return false
    }
    // Check if session has expired
    const sessionAge = Date.now() - walletData.value.unlockedAt
    if (sessionAge > SESSION_TIMEOUT) {
      // Session expired, clear it
      walletData.value.unlockedAt = null
      walletData.value.sessionHash = null
      return false
    }
    return true
  })
  
  const hasAcceptedTerms = computed(() => !!walletData.value.termsAcceptedAt)

  // Generate a simple session hash
  const generateSessionHash = () => {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('')
  }

  // Actions
  const unlockWallet = async (password: string) => {
    // TODO: Implement actual wallet unlock logic with wallet-core
    // For now, just simulate unlock
    if (password) {
      walletData.value.unlockedAt = Date.now()
      walletData.value.sessionHash = generateSessionHash()
      return true
    }
    throw new Error("Invalid password")
  }

  const lockWallet = () => {
    walletData.value.unlockedAt = null
    walletData.value.sessionHash = null
  }

  // Refresh session to extend timeout
  const refreshSession = () => {
    if (walletData.value.sessionHash) {
      walletData.value.unlockedAt = Date.now()
    }
  }

  const acceptTerms = () => {
    walletData.value.termsAcceptedAt = Date.now()
  }

  const setWalletCreated = () => {
    walletData.value.keyUpdatedAt = Date.now()
  }

  const switchNetwork = (network: "mainnet" | "testnet") => {
    walletData.value.activeNetwork = network
  }

  return {
    // State
    walletData,
    isReady,
    // Promise to wait for storage to be ready
    waitForReady: () => storageReady,
    // Computed
    isWalletCreated,
    isUnlocked,
    hasAcceptedTerms,
    // Actions
    unlockWallet,
    lockWallet,
    refreshSession,
    acceptTerms,
    setWalletCreated,
    switchNetwork,
  }
})
