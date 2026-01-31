<script setup lang="ts">
// Auto-redirect to wallet on popup open (unless there's a deep link)
const router = useRouter()

onMounted(() => {
  // Don't redirect if we're handling a deep link request
  const hash = window.location.hash
  if (hash.includes('/request?') || hash.includes('/request#')) {
    return
  }
  router.replace("/action-popup/wallet")
})
</script>

<template>
  <div class="flex items-center justify-center h-full">
    <div class="text-center">
      <h1 class="text-xl font-bold mb-2">Valu Wallet</h1>
      <p class="text-gray-500 mb-4">Loading...</p>
      <UButton
        to="/action-popup/wallet"
        icon="ph:wallet"
        size="lg"
      >
        Open Wallet
      </UButton>
    </div>
  </div>
</template>

<style scoped></style>
