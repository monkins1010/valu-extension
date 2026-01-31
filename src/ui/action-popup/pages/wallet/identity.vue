<template>
  <!-- Identity screen - Based on mobile app design -->
  <div class="identity-main">
    <!-- Header -->
    <div class="page-header">
      <h1 class="page-title">Identity</h1>
      <div class="header-actions">
        <button class="icon-btn" @click="showInfo" title="Info">
          <UIcon name="ph:info" class="w-5 h-5" />
        </button>
        <button class="icon-btn" @click="addIdentity" title="Add identity">
          <UIcon name="ph:plus" class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Empty state -->
    <div class="identity-content">
      <div class="empty-state">
        <img 
          src="@/assets/customIcons/empty-verusid.png" 
          alt="No identity" 
          class="empty-illustration"
        />
        
        <h2 class="empty-title">No identity in your wallet</h2>
        <p class="empty-description">
          Link a VerusID to manage funds, authenticate across apps, and keep your data in your hands.
        </p>

        <div class="identity-actions">
          <UButton 
            variant="solid" 
            color="primary" 
            class="identity-btn primary-btn"
            @click="createVerusID"
          >
            Create free VerusID
          </UButton>

          <UButton 
            variant="outline" 
            color="primary" 
            class="identity-btn secondary-btn"
            @click="linkVerusID"
          >
            Link VerusID
          </UButton>

          <button class="info-link" @click="explainVerusID">
            <UIcon name="ph:info" class="w-4 h-4" />
            <span>VerusID explained</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom navigation -->
    <BottomNavBar />
  </div>
</template>

<script setup lang="ts">
import BottomNavBar from "@/components/wallet/BottomNavBar.vue"

const router = useRouter()

const showInfo = () => {
  // TODO: Show info modal
  console.log("Show identity info")
}

const addIdentity = () => {
  // TODO: Navigate to add identity
  console.log("Add identity")
}

const createVerusID = () => {
  // TODO: Navigate to create VerusID flow
  console.log("Create VerusID")
}

const linkVerusID = () => {
  // TODO: Navigate to link VerusID flow
  console.log("Link VerusID")
}

const explainVerusID = () => {
  // TODO: Show VerusID explanation
  console.log("Explain VerusID")
}
</script>

<style scoped>
.identity-main {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #6b7280;
  cursor: pointer;
  border-radius: 8px;
  transition: background 0.2s, color 0.2s;
}

.icon-btn:hover {
  background: #f3f4f6;
  color: #1f2937;
}

.identity-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 280px;
}

.empty-illustration {
  width: 160px;
  height: auto;
  margin-bottom: 24px;
}

.empty-title {
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 12px;
}

.empty-description {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  margin: 0 0 24px;
}

.identity-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.identity-btn {
  width: 200px;
  border-radius: 24px !important;
  font-weight: 600;
}

.primary-btn {
  background: #14C4E9 !important;
  border-color: #14C4E9 !important;
}

.secondary-btn {
  background: #e0f7fa !important;
  border-color: transparent !important;
  color: #14C4E9 !important;
}

.info-link {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 8px 16px;
  background: transparent;
  border: none;
  color: #6b7280;
  font-size: 14px;
  cursor: pointer;
  transition: color 0.2s;
}

.info-link:hover {
  color: #1f2937;
}

.info-link span {
  font-style: italic;
}
</style>
