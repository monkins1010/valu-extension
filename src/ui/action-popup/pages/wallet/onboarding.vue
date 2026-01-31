<template>
  <!-- Onboarding screen - Migrated from wallet/src/views/Onboarding -->
  <div class="onboarding">
    <div class="onboarding-header">
      <img src="@/assets/customIcons/ValuBrand.png" alt="Valu Wallet" class="w-20 h-auto" />
    </div>

    <div class="onboarding-content">
      <h2 class="text-xl font-semibold mb-2 text-center">
        {{ isImport ? "Import Wallet" : "Create New Wallet" }}
      </h2>
      <p class="text-white/70 text-sm text-center mb-6">
        {{
          isImport
            ? "Enter your 12 or 24 word recovery phrase"
            : "Set up your new wallet with a secure password"
        }}
      </p>

      <!-- Terms acceptance -->
      <div v-if="!walletStore.hasAcceptedTerms && !termsAccepted" class="terms-section">
        <div class="terms-box">
          <h3 class="text-lg font-medium mb-3">Terms of Service</h3>
          <div class="terms-content">
            <p class="text-sm text-white/80 mb-4">
              By using this wallet, you agree to the following:
            </p>
            <ul class="text-sm text-white/70 space-y-2 list-disc list-inside">
              <li>You are solely responsible for your recovery phrase</li>
              <li>Never share your recovery phrase with anyone</li>
              <li>We cannot recover lost funds or passwords</li>
              <li>Always verify transaction details before signing</li>
            </ul>
          </div>
        </div>

        <UButton
          block
          size="lg"
          class="mt-4"
          @click="acceptTerms"
        >
          I Accept the Terms
        </UButton>
      </div>

      <!-- Wallet setup form -->
      <form v-else class="setup-form" @submit.prevent="setupWallet">
        <!-- Import seed phrase -->
        <div v-if="isImport" class="form-group">
          <label class="text-sm text-white/80 mb-1 block">Recovery Phrase</label>
          <UTextarea
            v-model="seedPhrase"
            placeholder="Enter your 12 or 24 word recovery phrase..."
            :rows="4"
            class="w-full"
          />
        </div>

        <!-- Password fields -->
        <div class="form-group">
          <label class="text-sm text-white/80 mb-1 block">Password</label>
          <UInput
            v-model="password"
            type="password"
            placeholder="Create a strong password"
            size="lg"
            class="w-full"
          />
        </div>

        <div class="form-group">
          <label class="text-sm text-white/80 mb-1 block">Confirm Password</label>
          <UInput
            v-model="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            size="lg"
            class="w-full"
          />
        </div>

        <p v-if="error" class="text-red-400 text-sm mt-2">
          {{ error }}
        </p>

        <div class="footer-container">
          <RouterLink
            to="/action-popup/wallet"
            class="text-white/70 hover:text-white text-sm mb-4 text-center block"
          >
            ← Back
          </RouterLink>

          <UButton
            type="submit"
            block
            size="lg"
            :loading="loading"
          >
            {{ isImport ? "Import Wallet" : "Create Wallet" }}
          </UButton>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"

const route = useRoute()
const router = useRouter()
const walletStore = useWalletStore()

const isImport = computed(() => route.query.import === "true")

const termsAccepted = ref(false)
const seedPhrase = ref("")
const password = ref("")
const confirmPassword = ref("")
const loading = ref(false)
const error = ref<string | null>(null)

const acceptTerms = () => {
  walletStore.acceptTerms()
  termsAccepted.value = true
}

const setupWallet = async () => {
  error.value = null

  // Validation
  if (password.value.length < 8) {
    error.value = "Password must be at least 8 characters"
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = "Passwords do not match"
    return
  }

  if (isImport.value && !seedPhrase.value.trim()) {
    error.value = "Please enter your recovery phrase"
    return
  }

  if (isImport.value) {
    const words = seedPhrase.value.trim().split(/\s+/)
    if (words.length !== 12 && words.length !== 24) {
      error.value = "Recovery phrase must be 12 or 24 words"
      return
    }
  }

  loading.value = true

  try {
    // TODO: Integrate with wallet-core for actual wallet creation/import
    // For now, just simulate success
    await new Promise((resolve) => setTimeout(resolve, 1000))

    walletStore.setWalletCreated()
    await walletStore.unlockWallet(password.value)
    router.replace("/action-popup/wallet/assets")
  } catch (e) {
    error.value = "Failed to setup wallet. Please try again."
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.onboarding {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: 32px 24px 24px;
  background: linear-gradient(
    180deg,
    #0a1628 0%,
    #0d2137 50%,
    #0a1628 100%
  );
  color: white;
}

.onboarding-header {
  display: flex;
  justify-content: center;
  padding: 16px 0;
}

.onboarding-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.terms-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.terms-box {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  flex: 1;
}

.terms-content {
  max-height: 200px;
  overflow-y: auto;
}

.setup-form {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.form-group {
  margin-bottom: 16px;
}

.footer-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: flex-end;
  padding-bottom: 20px;
}
</style>
