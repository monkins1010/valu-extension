<template>
  <!-- Wallet Stats - Migrated from wallet/src/views/Wallet/WalletStats.vue -->
  <div class="wallet-stats">
    <div class="stats-balance">
      <span class="balance-label">Total Balance</span>
      <span class="balance-value">${{ formatBalance(totalBalance) }}</span>
    </div>

    <div class="stats-actions">
      <div class="action-btn" @click="navigateTo('/action-popup/wallet/receive')">
        <div class="action-icon receive">
          <UIcon name="ph:arrow-down" class="w-5 h-5" />
        </div>
        <span class="action-label">Receive</span>
      </div>

      <div class="action-btn" @click="navigateTo('/action-popup/wallet/send')">
        <div class="action-icon send">
          <UIcon name="ph:arrow-up" class="w-5 h-5" />
        </div>
        <span class="action-label">Send</span>
      </div>

      <div class="action-btn" @click="navigateTo('/action-popup/wallet/swap')">
        <div class="action-icon swap">
          <UIcon name="ph:arrows-left-right" class="w-5 h-5" />
        </div>
        <span class="action-label">Swap</span>
      </div>

      <div class="action-btn" @click="navigateTo('/action-popup/wallet/buy')">
        <div class="action-icon buy">
          <UIcon name="ph:shopping-cart" class="w-5 h-5" />
        </div>
        <span class="action-label">Buy</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()

// TODO: Connect to actual wallet balance data
const totalBalance = ref(0)

const formatBalance = (value: number): string => {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const navigateTo = (path: string) => {
  router.push(path)
}
</script>

<style scoped>
.wallet-stats {
  padding: 20px 16px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 1px solid #e5e7eb;
}

.stats-balance {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
}

.balance-label {
  font-size: 12px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.balance-value {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
}

.stats-actions {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.action-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
  transition: transform 0.2s;
}

.action-btn:hover .action-icon {
  transform: scale(1.1);
}

.action-icon.receive {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
}

.action-icon.send {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
}

.action-icon.swap {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
}

.action-icon.buy {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
}

.action-label {
  font-size: 12px;
  color: #4b5563;
  font-weight: 500;
}
</style>
