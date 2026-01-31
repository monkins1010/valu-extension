<template>
  <!-- Valu Wallet Logo - Using ValuBrand.png -->
  <img 
    src="@/assets/customIcons/ValuBrand.png" 
    alt="Valu Wallet" 
    :class="props.class"
    class="valu-logo"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  class?: string
  textColor?: string
  variant?: "light" | "dark"
}>()
</script>

<style scoped>
.valu-logo {
  height: 48px;
  width: auto;
}
</style>
