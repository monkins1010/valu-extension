<template>
  <!-- Services screen - Based on mobile app design -->
  <div class="services-main">
    <!-- Header -->
    <div class="page-header">
      <h1 class="page-title">Services</h1>
    </div>

    <!-- Service cards -->
    <div class="services-content">
      <!-- Valu Social Card -->
      <div class="service-card social-card" @click="openValuSocial">
        <img src="@/assets/customIcons/valusocial.png" alt="Valu Social" class="card-bg" />
        <div class="card-content">
          <h3 class="card-title">Immerse yourself in Valu Social</h3>
          <p class="card-subtitle">Connect with the community</p>
        </div>
      </div>

      <!-- Proof of Personhood Card -->
      <div class="service-card personhood-card" @click="openPersonhood">
        <div class="card-content">
          <h3 class="card-title">Get your Proof of Personhood</h3>
          <p class="card-subtitle">Prove you're human, on-chain</p>
        </div>
      </div>

      <!-- Address Book Card -->
      <div class="service-card addressbook-card" @click="openAddressBook">
        <div class="card-content">
          <h3 class="card-title">Address book</h3>
          <p class="card-subtitle">Save addresses for easy access</p>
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

const openValuSocial = () => {
  // TODO: Navigate to Valu Social or open external link
  console.log("Open Valu Social")
}

const openPersonhood = () => {
  // TODO: Navigate to Proof of Personhood screen
  console.log("Open Proof of Personhood")
}

const openAddressBook = () => {
  // TODO: Navigate to Address Book screen
  console.log("Open Address Book")
}
</script>

<style scoped>
.services-main {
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

.services-content {
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.service-card {
  position: relative;
  border-radius: 16px;
  padding: 20px;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}

.service-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.card-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.card-content {
  position: relative;
  z-index: 1;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px;
}

.card-subtitle {
  font-size: 14px;
  margin: 0;
  opacity: 0.8;
}

.social-card {
  height: 140px;
  display: flex;
  align-items: flex-end;
}

.social-card .card-title,
.social-card .card-subtitle {
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.personhood-card {
  background: linear-gradient(135deg, #14C4E9 0%, #3b82f6 100%);
  min-height: 100px;
  display: flex;
  align-items: center;
}

.personhood-card .card-title,
.personhood-card .card-subtitle {
  color: white;
}

.addressbook-card {
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  min-height: 80px;
  display: flex;
  align-items: center;
}

.addressbook-card .card-title {
  color: #14C4E9;
}

.addressbook-card .card-subtitle {
  color: #6b7280;
}
</style>
