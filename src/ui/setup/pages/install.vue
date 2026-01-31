<script setup lang="ts">
const displayName = __DISPLAY_NAME__

const openWallet = () => {
  // Try to open popup, fallback to opening in new tab
  if (chrome?.action?.openPopup) {
    chrome.action.openPopup().catch(() => {
      // Fallback: open popup page in current tab
      window.location.href = chrome.runtime.getURL('src/ui/action-popup/index.html')
    })
  } else {
    // Open popup page directly
    window.location.href = chrome.runtime.getURL('src/ui/action-popup/index.html')
  }
}
</script>

<template>
  <div
    class="w-full h-full flex flex-col justify-center items-center text-center md:my-12"
  >
    <div class="mb-6">
      <img 
        src="@/assets/logo.png" 
        alt="Valu Wallet" 
        class="w-24 h-24 mx-auto"
      />
    </div>
    
    <h1 class="text-2xl font-bold mb-4">🎉 Welcome to {{ displayName }}!</h1>
    
    <p class="text-gray-600 dark:text-gray-300 mb-6 max-w-md">
      Thank you for installing Valu Wallet! Your multi-chain crypto wallet for 
      Verus, Bitcoin, and more.
    </p>

    <div class="flex flex-col gap-4 items-center">
      <button 
        @click="openWallet"
        class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium cursor-pointer"
      >
        Open Wallet
      </button>
      
      <p class="text-sm text-gray-500">
        Click the extension icon in your browser toolbar to get started.
      </p>
    </div>

    <div class="mt-12 text-sm text-gray-400">
      <p>Features:</p>
      <ul class="list-disc list-inside mt-2 text-left">
        <li>Multi-chain support (Verus, Bitcoin, Solana)</li>
        <li>VerusID identity management</li>
        <li>DeFi basket transactions</li>
        <li>Secure seed phrase storage</li>
      </ul>
    </div>
  </div>
</template>

<style lang="css" scoped></style>
