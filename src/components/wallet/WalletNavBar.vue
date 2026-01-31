<template>
  <!-- Wallet NavBar - Migrated from wallet/src/components/NavBar.vue -->
  <div class="wallet-navbar">
    <RouterLink
      v-if="props.showBack"
      :to="props.backPath || '/action-popup/wallet/assets'"
      class="navbar-back"
    >
      <UIcon name="ph:caret-left" class="w-5 h-5" />
      {{ props.backLabel || "Back" }}
    </RouterLink>

    <div class="navbar-title" :class="{ 'w-full text-center': !props.showBack && !props.showMenu }">
      <strong>{{ props.title }}</strong>
      <span v-if="props.subtitle" class="text-gray-500 text-sm ml-1">
        ({{ props.subtitle }})
      </span>
    </div>

    <div v-if="props.showMenu" class="navbar-menu" @click.stop="showMenuList = !showMenuList">
      <UIcon name="ph:list" class="w-6 h-6" />

      <!-- Menu dropdown -->
      <div v-if="showMenuList" class="menu-dropdown" v-click-outside="hideMenu">
        <div class="menu-item" @click="navigateTo('/action-popup/wallet/manage-assets')">
          <UIcon name="ph:coins" class="w-5 h-5" />
          Manage Assets
        </div>
        <div class="menu-item" @click="navigateTo('/action-popup/wallet/accounts')">
          <UIcon name="ph:users" class="w-5 h-5" />
          Manage Accounts
        </div>
        <div class="menu-item" @click="navigateTo('/action-popup/wallet/settings')">
          <UIcon name="ph:gear" class="w-5 h-5" />
          Settings
        </div>
        <div class="menu-item" @click="navigateTo('/action-popup/wallet/backup')">
          <UIcon name="ph:file-text" class="w-5 h-5" />
          Backup Seed
        </div>
        <div class="menu-item" @click="lockWallet">
          <UIcon name="ph:lock" class="w-5 h-5" />
          Lock
        </div>
      </div>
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

const props = defineProps<{
  title: string
  subtitle?: string
  showBack?: boolean
  backPath?: string
  backLabel?: string
  showMenu?: boolean
}>()

const router = useRouter()
const walletStore = useWalletStore()

const showMenuList = ref(false)

const hideMenu = () => {
  showMenuList.value = false
}

const navigateTo = (path: string) => {
  showMenuList.value = false
  router.push(path)
}

const lockWallet = () => {
  showMenuList.value = false
  walletStore.lockWallet()
  router.replace("/action-popup/wallet")
}
</script>

<style scoped>
.wallet-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #e5e7eb;
  background: white;
  position: relative;
}

.navbar-back {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #6366f1;
  font-size: 14px;
  text-decoration: none;
}

.navbar-back:hover {
  color: #4f46e5;
}

.navbar-title {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.navbar-title strong {
  font-weight: 600;
}

.navbar-menu {
  padding: 4px;
  cursor: pointer;
  border-radius: 8px;
}

.navbar-menu:hover {
  background: #f3f4f6;
}

.menu-dropdown {
  position: absolute;
  top: 100%;
  right: 16px;
  margin-top: 4px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 100;
  min-width: 180px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
}

.menu-item:hover {
  background: #f3f4f6;
}
</style>
