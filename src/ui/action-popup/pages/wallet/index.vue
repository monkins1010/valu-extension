<template>
  <!-- Splash screen - Migrated from wallet/src/views/Splash.vue -->
  <div class="splash-screen">
    <div class="splash-logo">
      <img src="@/assets/customIcons/ValuBrand.png" alt="Valu Wallet" class="w-24 h-auto" />
    </div>

    <div class="splash-tagline">
      <h2 class="text-2xl font-semibold mb-2">Valu Wallet</h2>
      <p class="text-white/80">
        Store, send, and swap your crypto assets
      </p>
    </div>

    <!-- Loading state while storage loads -->
    <div v-if="isLoading" class="footer-container">
      <div class="flex justify-center">
        <UIcon name="ph:spinner" class="w-8 h-8 animate-spin text-white/60" />
      </div>
    </div>

    <div class="footer-container" v-else-if="showFooter">
      <template v-if="walletStore.isWalletCreated">
        <RouterLink to="/action-popup/wallet/open">
          <UButton
            block
            size="lg"
            variant="soft"
            color="neutral"
            id="open_wallet_option"
          >
            Open Wallet
          </UButton>
        </RouterLink>

        <RouterLink
          to="/action-popup/wallet/onboarding"
          class="text-white/80 hover:text-white text-sm mt-4 text-center block"
        >
          Import with Seed Phrase
        </RouterLink>
      </template>

      <template v-else>
        <RouterLink to="/action-popup/wallet/onboarding">
          <UButton
            block
            size="lg"
            variant="solid"
            color="primary"
            id="create_new_wallet_option"
          >
            Create New Wallet
          </UButton>
        </RouterLink>

        <RouterLink
          to="/action-popup/wallet/onboarding?import=true"
          class="text-white/80 hover:text-white text-sm mt-4 text-center block"
        >
          Import with Seed Phrase
        </RouterLink>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"

const router = useRouter()
const walletStore = useWalletStore()

const showFooter = ref(false)
const isLoading = ref(true)

onMounted(async () => {
  // Wait for storage to be loaded before making routing decisions
  await walletStore.waitForReady()
  isLoading.value = false
  
  // Auto-redirect based on wallet state
  if (walletStore.isUnlocked) {
    router.replace("/action-popup/wallet/assets")
  } else if (walletStore.isWalletCreated) {
    router.replace("/action-popup/wallet/open")
  } else {
    // Show footer with options
    nextTick(() => {
      showFooter.value = true
    })
  }
})
</script>

<style scoped>
.splash-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 360px;
  height: 600px;
  padding: 40px 24px 24px;
  background: linear-gradient(
    180deg,
    #0a1628 0%,
    #0d2137 50%,
    #0a1628 100%
  );
  color: white;
  text-align: center;
  overflow: hidden;
}

.splash-logo {
  padding: 40px 0;
}

.splash-tagline {
  margin-bottom: 32px;
}

.footer-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: flex-end;
  width: 100%;
  padding-bottom: 20px;
}
</style>
