<template>
  <!-- Settings screen - Based on mobile app design -->
  <div class="settings-main">
    <!-- Header -->
    <div class="page-header">
      <h1 class="page-title">Settings</h1>
    </div>

    <!-- Settings list -->
    <div class="settings-content">
      <div class="settings-list">
        <!-- Profile & Security -->
        <div class="settings-item" @click="openProfileSecurity">
          <div class="item-icon">
            <UIcon name="ph:user" class="w-5 h-5" />
          </div>
          <div class="item-content">
            <span class="item-title">Profile & security</span>
            <span class="item-subtitle">Identity, security and seed recovery</span>
          </div>
          <UIcon name="ph:caret-right" class="item-arrow" />
        </div>

        <!-- Wallet -->
        <div class="settings-item" @click="openWalletSettings">
          <div class="item-icon">
            <UIcon name="ph:wallet" class="w-5 h-5" />
          </div>
          <div class="item-content">
            <span class="item-title">Wallet</span>
            <span class="item-subtitle">General preferences, RPC overrides, and cache options</span>
          </div>
          <UIcon name="ph:caret-right" class="item-arrow" />
        </div>

        <!-- App Info -->
        <div class="settings-item" @click="openAppInfo">
          <div class="item-icon">
            <UIcon name="ph:info" class="w-5 h-5" />
          </div>
          <div class="item-content">
            <span class="item-title">App info</span>
            <span class="item-subtitle">Version details, licenses, and diagnostics</span>
          </div>
          <UIcon name="ph:caret-right" class="item-arrow" />
        </div>

        <!-- Test Wallet-Core (Development) -->
        <div class="settings-item" @click="openTestWalletCore">
          <div class="item-icon">
            <UIcon name="ph:flask" class="w-5 h-5" />
          </div>
          <div class="item-content">
            <span class="item-title">Test Wallet-Core</span>
            <span class="item-subtitle">Development test page for wallet-core integration</span>
          </div>
          <UIcon name="ph:caret-right" class="item-arrow" />
        </div>
      </div>

      <!-- Lock profile button -->
      <div class="lock-section">
        <UButton 
          variant="outline" 
          color="primary" 
          class="lock-btn"
          @click="lockProfile"
        >
          <UIcon name="ph:lock" class="w-5 h-5 mr-2" />
          Lock profile
        </UButton>
      </div>
    </div>

    <!-- Bottom navigation -->
    <BottomNavBar />
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"
import BottomNavBar from "@/components/wallet/BottomNavBar.vue"

const router = useRouter()
const walletStore = useWalletStore()

const openProfileSecurity = () => {
  // TODO: Navigate to profile & security settings
  console.log("Open profile & security")
}

const openWalletSettings = () => {
  // TODO: Navigate to wallet settings
  console.log("Open wallet settings")
}

const openAppInfo = () => {
  // TODO: Navigate to app info
  console.log("Open app info")
}

const openTestWalletCore = () => {
  router.push("/action-popup/wallet/test-wallet-core")
}

const lockProfile = () => {
  walletStore.lockWallet()
  router.push("/action-popup/wallet/open")
}
</script>

<style scoped>
.settings-main {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
}

.page-header {
  padding: 16px 20px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.settings-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 16px;
  overflow-y: auto;
}

.settings-list {
  display: flex;
  flex-direction: column;
}

.settings-item {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
}

.settings-item:hover {
  background: #f9fafb;
  margin: 0 -16px;
  padding: 16px;
}

.settings-item:last-child {
  border-bottom: none;
}

.item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin-right: 12px;
  color: #1f2937;
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.item-subtitle {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.3;
}

.item-arrow {
  width: 20px;
  height: 20px;
  color: #9ca3af;
}

.lock-section {
  display: flex;
  justify-content: center;
  padding: 32px 0;
}

.lock-btn {
  border-radius: 24px !important;
  padding: 12px 32px !important;
  background: #e0f7fa !important;
  border-color: transparent !important;
  color: #14C4E9 !important;
  font-weight: 600;
}

.lock-btn:hover {
  background: #b2ebf2 !important;
}
</style>
