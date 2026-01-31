<template>
  <!-- Wallet Tabs - Migrated from wallet/src/views/Wallet/WalletTabs.vue -->
  <div class="wallet-tabs">
    <RouterLink
      to="/action-popup/wallet/assets"
      class="tab-item"
      :class="{ active: isActiveTab('assets') }"
    >
      <UIcon name="ph:coins" class="w-5 h-5" />
      <span>Assets</span>
    </RouterLink>

    <RouterLink
      to="/action-popup/wallet/activity"
      class="tab-item"
      :class="{ active: isActiveTab('activity') }"
    >
      <UIcon name="ph:clock-counter-clockwise" class="w-5 h-5" />
      <span>Activity</span>
    </RouterLink>

    <RouterLink
      to="/action-popup/wallet/nfts"
      class="tab-item"
      :class="{ active: isActiveTab('nfts') }"
    >
      <UIcon name="ph:image" class="w-5 h-5" />
      <span>NFTs</span>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const isActiveTab = (tabName: string): boolean => {
  const path = route.path
  if (tabName === "assets") {
    return path.includes("/wallet/assets") || path === "/action-popup/wallet"
  }
  return path.includes(`/wallet/${tabName}`)
}
</script>

<style scoped>
.wallet-tabs {
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  background: white;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 8px;
  font-size: 12px;
  color: #6b7280;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.tab-item:hover {
  color: #4f46e5;
  background: #f8fafc;
}

.tab-item.active {
  color: #4f46e5;
  border-bottom-color: #4f46e5;
}
</style>
