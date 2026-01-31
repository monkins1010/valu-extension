<script setup lang="ts">
const displayName = __DISPLAY_NAME__
const version = __VERSION__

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

    <h1 class="text-2xl font-bold mb-4">🚀 {{ displayName }} Updated!</h1>
    
    <p class="text-gray-600 dark:text-gray-300 mb-2">
      You're now running version <strong>{{ version }}</strong>
    </p>

    <p class="text-gray-500 dark:text-gray-400 mb-6 max-w-md">
      Thank you for keeping Valu Wallet up to date!
    </p>

    <div class="flex flex-col gap-4 items-center">
      <button 
        @click="openWallet"
        class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium cursor-pointer"
      >
        Open Wallet
      </button>
      
      <p class="text-sm text-gray-500">
        You can close this tab and continue using the extension.
      </p>
    </div>

    <div class="mt-12 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg max-w-md">
      <h3 class="font-semibold mb-2">What's New</h3>
      <ul class="text-sm text-gray-600 dark:text-gray-300 text-left list-disc list-inside">
        <li>Improved stability and performance</li>
        <li>Bug fixes and security updates</li>
      </ul>
    </div>
  </div>
</template>

<style lang="css" scoped></style>
