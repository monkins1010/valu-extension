<template>
  <!-- Unlock/Open wallet screen - Migrated from wallet/src/views/UnlockWallet.vue -->
  <div class="unlock-wallet">
    <div class="unlock-header">
      <img src="@/assets/logo.png" alt="Valu Wallet" class="w-20 h-auto" />
    </div>

    <div class="unlock-tagline">
      <h2 class="text-xl font-semibold mb-2">Welcome Back</h2>
      <p class="text-white/70 text-sm">Enter your password to unlock</p>
    </div>

    <form class="unlock-form" @submit.prevent="unlock">
      <div class="form-group">
        <label for="password" class="text-sm text-white/80 mb-1 block text-left">
          Password
        </label>
        <UInput
          v-model="password"
          type="password"
          id="password"
          placeholder="Enter your password"
          :disabled="loading"
          autocomplete="off"
          size="lg"
          class="w-full"
        />
        <p v-if="error" class="text-red-400 text-sm mt-2">
          {{ error }}
        </p>
      </div>

      <div class="footer-container">
        <RouterLink
          to="/action-popup/wallet/onboarding?import=true"
          class="text-white/70 hover:text-white text-sm mb-4 text-center block"
        >
          Forgot password? Import with seed phrase
        </RouterLink>

        <UButton
          type="submit"
          block
          size="lg"
          :loading="loading"
          id="unlock_button"
        >
          <template v-if="loading">
            <SpinnerIcon class="w-5 h-5 mr-2" />
            Unlocking...
          </template>
          <template v-else>Unlock</template>
        </UButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"
import SpinnerIcon from "@/components/wallet/SpinnerIcon.vue"

const router = useRouter()
const walletStore = useWalletStore()

const password = ref("")
const loading = ref(false)
const error = ref<string | null>(null)

// Clear error when password changes
watch(password, () => {
  error.value = null
})

const unlock = async () => {
  error.value = null
  loading.value = true

  try {
    await walletStore.unlockWallet(password.value)
    router.replace("/action-popup/wallet/assets")
  } catch (e) {
    error.value = "Incorrect password. Please try again."
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.unlock-wallet {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
  padding: 50px 24px 24px;
  background: linear-gradient(
    180deg,
    #0a1628 0%,
    #0d2137 50%,
    #0a1628 100%
  );
  color: white;
}

.unlock-header {
  padding: 24px 0;
}

.unlock-tagline {
  margin-bottom: 32px;
  text-align: center;
}

.unlock-form {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
}

.form-group {
  margin-bottom: 16px;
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
