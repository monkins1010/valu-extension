<template>
  <!-- Wallet Activity screen - Placeholder -->
  <div class="wallet-main">
    <WalletHeader />
    <WalletNavBar title="Activity" :subtitle="walletStore.walletData.activeNetwork" :show-menu="true" />
    <WalletStats />
    <WalletTabs />

    <div class="wallet-content">
      <div class="empty-state">
        <UIcon name="ph:clock-counter-clockwise" class="w-16 h-16 text-gray-300 mb-4" />
        <h3 class="text-lg font-medium text-gray-600 mb-2">No Activity Yet</h3>
        <p class="text-sm text-gray-500">
          Your transaction history will appear here
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"
import WalletHeader from "@/components/wallet/WalletHeader.vue"
import WalletNavBar from "@/components/wallet/WalletNavBar.vue"
import WalletStats from "@/components/wallet/WalletStats.vue"
import WalletTabs from "@/components/wallet/WalletTabs.vue"

const walletStore = useWalletStore()
</script>

<style scoped>
.wallet-main {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
}

.wallet-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
}
</style>
