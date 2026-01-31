<template>
  <!-- Wallet Header - Migrated from wallet/src/components/Head.vue -->
  <div class="wallet-header">
    <RouterLink to="/action-popup/wallet/assets" class="header-logo">
      <img src="@/assets/logo.png" alt="Valu Wallet" class="w-8 h-auto" />
    </RouterLink>

    <div class="header-network" @click.stop="toggleNetworks">
      <span class="network-label">{{ walletStore.walletData.activeNetwork }}</span>
      <UIcon :name="showNetworks ? 'ph:caret-up' : 'ph:caret-down'" class="w-4 h-4" />

      <!-- Network dropdown -->
      <div v-if="showNetworks" class="network-dropdown" v-click-outside="hideNetworks">
        <div
          class="network-option"
          :class="{ active: walletStore.walletData.activeNetwork === 'mainnet' }"
          @click="switchNetwork('mainnet')"
        >
          Mainnet
        </div>
        <div
          class="network-option"
          :class="{ active: walletStore.walletData.activeNetwork === 'testnet' }"
          @click="switchNetwork('testnet')"
        >
          Testnet
        </div>
      </div>
    </div>

    <div class="header-connection" @click.stop="toggleConnectionDrawer">
      <UIcon
        :name="isConnected ? 'ph:link' : 'ph:link-break'"
        class="w-4 h-4"
        :class="isConnected ? 'text-green-500' : 'text-gray-400'"
      />
      <span class="connection-label">
        {{ isConnected ? "Connected" : "Connect" }}
      </span>
      <UIcon :name="showConnectionDrawer ? 'ph:caret-up' : 'ph:caret-down'" class="w-4 h-4" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"

// Extend HTMLElement for click outside handler
interface ClickOutsideHTMLElement extends HTMLElement {
  _clickOutside?: (event: MouseEvent) => void
}

// Click outside directive
const vClickOutside = {
  mounted(el: ClickOutsideHTMLElement, binding: { value: () => void }) {
    el._clickOutside = (event: MouseEvent) => {
      if (!el.contains(event.target as Node)) {
        binding.value()
      }
    }
    document.addEventListener("click", el._clickOutside)
  },
  unmounted(el: ClickOutsideHTMLElement) {
    if (el._clickOutside) {
      document.removeEventListener("click", el._clickOutside)
    }
  },
}

const walletStore = useWalletStore()

const showNetworks = ref(false)
const showConnectionDrawer = ref(false)
const isConnected = ref(false) // TODO: Implement dApp connection state

const toggleNetworks = () => {
  showNetworks.value = !showNetworks.value
  if (showNetworks.value) {
    showConnectionDrawer.value = false
  }
}

const hideNetworks = () => {
  showNetworks.value = false
}

const toggleConnectionDrawer = () => {
  showConnectionDrawer.value = !showConnectionDrawer.value
  if (showConnectionDrawer.value) {
    showNetworks.value = false
  }
}

const switchNetwork = (network: "mainnet" | "testnet") => {
  walletStore.switchNetwork(network)
  showNetworks.value = false
}
</script>

<style scoped>
.wallet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: linear-gradient(90deg, #0a1628 0%, #0d2137 100%);
  color: white;
}

.header-logo {
  display: flex;
  align-items: center;
}

.header-network {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  font-size: 12px;
  text-transform: capitalize;
}

.header-network:hover {
  background: rgba(255, 255, 255, 0.15);
}

.network-dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 8px;
  background: #0a1628;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  z-index: 100;
  min-width: 120px;
}

.network-option {
  padding: 10px 16px;
  cursor: pointer;
  font-size: 13px;
}

.network-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.network-option.active {
  background: rgba(92, 107, 192, 0.3);
  color: #a5b4fc;
}

.header-connection {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  font-size: 12px;
}

.header-connection:hover {
  background: rgba(255, 255, 255, 0.15);
}

.connection-label {
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
