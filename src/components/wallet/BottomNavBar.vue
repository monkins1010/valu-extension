<template>
  <!-- Bottom Navigation Bar - Based on mobile app design -->
  <nav class="bottom-nav">
    <RouterLink 
      to="/action-popup/wallet/assets" 
      class="nav-item"
      :class="{ active: isActive('/action-popup/wallet/assets') }"
    >
      <UIcon name="ph:wallet" class="nav-icon" />
      <span class="nav-label">Wallet</span>
    </RouterLink>

    <RouterLink 
      to="/action-popup/wallet/services" 
      class="nav-item"
      :class="{ active: isActive('/action-popup/wallet/services') }"
    >
      <UIcon name="ph:circles-three-plus" class="nav-icon" />
      <span class="nav-label">Services</span>
    </RouterLink>

    <RouterLink 
      to="/action-popup/wallet/identity" 
      class="nav-item"
      :class="{ active: isActive('/action-popup/wallet/identity') }"
    >
      <UIcon name="ph:at" class="nav-icon" />
      <span class="nav-label">Identity</span>
    </RouterLink>

    <RouterLink 
      to="/action-popup/wallet/settings" 
      class="nav-item"
      :class="{ active: isActive('/action-popup/wallet/settings') }"
    >
      <UIcon name="ph:gear" class="nav-icon" />
      <span class="nav-label">Settings</span>
    </RouterLink>

    <RouterLink 
      to="/action-popup/wallet/scan" 
      class="nav-item"
      :class="{ active: isActive('/action-popup/wallet/scan') }"
    >
      <UIcon name="ph:scan" class="nav-icon" />
      <span class="nav-label">Scan</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()

const isActive = (path: string) => {
  return route.path === path || route.path.startsWith(path + '/')
}
</script>

<style scoped>
.bottom-nav {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 8px 0 12px;
  background: #0a1628;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  color: #6b7280;
  text-decoration: none;
  transition: color 0.2s;
}

.nav-item:hover {
  color: #9ca3af;
}

.nav-item.active {
  color: #14C4E9;
}

.nav-icon {
  width: 24px;
  height: 24px;
}

.nav-label {
  font-size: 10px;
  font-weight: 500;
}
</style>
