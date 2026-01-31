<script setup lang="ts">
const route = useRoute()

// Check if we're on a wallet or request page (don't show default header/footer)
const isFullScreenPage = computed(() => 
  route.path.startsWith("/action-popup/wallet") || 
  route.path.startsWith("/action-popup/request")
)
</script>

<template>
  <UApp class="popup-app">
    <!-- Use default header/footer for non-wallet pages -->
    <template v-if="!isFullScreenPage">
      <AppHeader />
      <div class="p-4 prose dark:prose-invert">
        <RouterView />
      </div>
      <AppFooter />
    </template>

    <!-- Wallet and request pages have their own layout -->
    <template v-else>
      <div class="wallet-container">
        <RouterView />
      </div>
    </template>
  </UApp>
</template>

<style>
/* Global popup sizing - ensure consistent dimensions */
html, body, #app {
  width: 360px !important;
  min-width: 360px !important;
  max-width: 360px !important;
  height: 600px !important;
  min-height: 600px !important;
  max-height: 600px !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
}

.popup-app {
  width: 360px !important;
  height: 600px !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.wallet-container {
  width: 360px;
  height: 600px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #ffffff;
}
</style>
