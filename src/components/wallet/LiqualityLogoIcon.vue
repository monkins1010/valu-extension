<template>
  <!-- Logo icon - Using ValuBrand.png -->
  <img 
    src="@/assets/customIcons/ValuBrand.png" 
    alt="Valu Wallet" 
    :class="props.class"
    class="valu-logo-icon"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  class?: string
}>()
</script>

<style scoped>
.valu-logo-icon {
  height: 32px;
  width: auto;
}
</style>
