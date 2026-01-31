<template>
  <!-- Asset List - Placeholder for wallet assets list -->
  <div class="asset-list">
    <div v-if="assets.length === 0" class="empty-state">
      <UIcon name="ph:coins" class="w-16 h-16 text-gray-300 mb-4" />
      <h3 class="text-lg font-medium text-gray-600 mb-2">No Assets Yet</h3>
      <p class="text-sm text-gray-500 mb-4">
        Get started by receiving or buying crypto
      </p>
      <UButton
        to="/action-popup/wallet/buy"
        variant="soft"
        icon="ph:shopping-cart"
      >
        Buy Crypto
      </UButton>
    </div>

    <div v-else>
      <div
        v-for="asset in assets"
        :key="asset.symbol"
        class="asset-item"
        @click="selectAsset(asset)"
      >
        <div class="asset-icon">
          <img :src="asset.icon" :alt="asset.name" class="w-10 h-10 rounded-full" />
        </div>
        <div class="asset-info">
          <div class="asset-name">{{ asset.name }}</div>
          <div class="asset-network">{{ asset.network }}</div>
        </div>
        <div class="asset-balance">
          <div class="asset-amount">{{ asset.balance }} {{ asset.symbol }}</div>
          <div class="asset-value">${{ asset.fiatValue }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Asset {
  symbol: string
  name: string
  network: string
  balance: string
  fiatValue: string
  icon: string
}

const router = useRouter()

// TODO: Connect to actual asset data from wallet-core
const assets = ref<Asset[]>([])

const selectAsset = (asset: Asset) => {
  router.push(`/action-popup/wallet/asset/${asset.symbol}`)
}
</script>

<style scoped>
.asset-list {
  padding-top: 16px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
}

.asset-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.asset-item:hover {
  background: #f8fafc;
}

.asset-icon {
  flex-shrink: 0;
}

.asset-info {
  flex: 1;
  min-width: 0;
}

.asset-name {
  font-weight: 600;
  font-size: 14px;
  color: #1f2937;
}

.asset-network {
  font-size: 12px;
  color: #6b7280;
}

.asset-balance {
  text-align: right;
}

.asset-amount {
  font-weight: 600;
  font-size: 14px;
  color: #1f2937;
}

.asset-value {
  font-size: 12px;
  color: #6b7280;
}
</style>
