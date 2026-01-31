<script setup lang="ts">
import valuBrand from "@/assets/customIcons/ValuBrand.png"
</script>

<template>
  <div class="flex justify-between gap-4 p-2 bg-neutral">
    <RouterLink
      to="/"
      class="flex gap-2 items-center"
    >
      <img :src="valuBrand" alt="Valu Wallet" class="h-7 w-auto" />
    </RouterLink>
    <div class="flex gap-2 justify-center">
      <UButton
        to="/common/about"
        icon="ph:question"
        variant="ghost"
      ></UButton>
      <UButton
        to="/options-page"
        icon="ph:gear"
        variant="ghost"
      ></UButton>
      <ThemeSwitch />
    </div>
  </div>
</template>

<style scoped></style>
