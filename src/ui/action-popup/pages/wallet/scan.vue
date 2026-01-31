<template>
  <!-- Scan screen - QR Code scanner placeholder -->
  <div class="scan-main">
    <!-- Header -->
    <div class="page-header">
      <h1 class="page-title">Scan</h1>
    </div>

    <!-- Scanner placeholder -->
    <div class="scan-content">
      <div class="scanner-placeholder">
        <UIcon name="ph:scan" class="scanner-icon" />
        <h2 class="scanner-title">QR Code Scanner</h2>
        <p class="scanner-description">
          Scan QR codes to send funds or connect to dApps
        </p>
        <UButton 
          variant="solid" 
          color="primary" 
          class="scan-btn"
          @click="startScanner"
        >
          <UIcon name="ph:camera" class="w-5 h-5 mr-2" />
          Open Camera
        </UButton>
      </div>
    </div>

    <!-- Bottom navigation -->
    <BottomNavBar />
  </div>
</template>

<script setup lang="ts">
import BottomNavBar from "@/components/wallet/BottomNavBar.vue"

const startScanner = () => {
  // TODO: Implement QR scanner
  console.log("Start QR scanner")
}
</script>

<style scoped>
.scan-main {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
}

.page-header {
  padding: 16px 20px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.scan-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.scanner-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 280px;
}

.scanner-icon {
  width: 80px;
  height: 80px;
  color: #14C4E9;
  margin-bottom: 24px;
}

.scanner-title {
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 12px;
}

.scanner-description {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  margin: 0 0 24px;
}

.scan-btn {
  border-radius: 24px !important;
  padding: 12px 32px !important;
  font-weight: 600;
  background: #14C4E9 !important;
  border-color: #14C4E9 !important;
}
</style>
