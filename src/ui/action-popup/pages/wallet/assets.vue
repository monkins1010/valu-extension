<template>
  <!-- Wallet Assets screen - Redesigned based on mobile app -->
  <div class="wallet-main">
    <!-- Header with total balance and actions -->
    <div class="wallet-header">
      <div class="balance-section">
        <span class="currency-symbol">$</span>
        <span class="balance-value">{{ hideAmounts ? '•••••' : totalBalance }}</span>
      </div>
      <div class="header-actions">
        <button class="icon-btn" @click="toggleHideAmounts" :title="hideAmounts ? 'Show amounts' : 'Hide amounts'">
          <UIcon :name="hideAmounts ? 'ph:eye-slash' : 'ph:eye'" class="w-5 h-5" />
        </button>
        <button class="icon-btn" @click="addCurrency" title="Add currency">
          <UIcon name="ph:plus" class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Asset list -->
    <div class="asset-list">
      <div 
        v-for="asset in assets" 
        :key="asset.symbol" 
        class="asset-item"
        @click="openAssetDetails(asset)"
      >
        <div class="asset-icon">
          <img :src="asset.icon" :alt="asset.name" class="w-10 h-10" />
        </div>
        <div class="asset-info">
          <span class="asset-name">{{ asset.name }}</span>
          <span class="asset-balance">{{ hideAmounts ? '••••' : asset.balance }} {{ asset.symbol }}</span>
        </div>
        <div class="asset-value">
          {{ hideAmounts ? '$•••••' : formatCurrency(asset.fiatValue) }}
        </div>
      </div>
    </div>

    <!-- Feature cards carousel -->
    <div class="feature-cards">
      <div class="cards-scroll">
        <div class="cards-inner">
          <div 
            v-if="visibleCards.proof" 
            key="proof"
            class="feature-card proof-card"
          >
            <button class="card-close" @click.stop="dismissCard('proof')">
              <UIcon name="ph:x" class="w-4 h-4" />
            </button>
            <span class="card-text">View my Proof of Personhood</span>
          </div>
          <div 
            v-if="visibleCards.social" 
            key="social"
            class="feature-card social-card"
          >
            <button class="card-close" @click.stop="dismissCard('social')">
              <UIcon name="ph:x" class="w-4 h-4" />
            </button>
            <img src="@/assets/customIcons/valusocial.png" alt="Valu Social" class="card-bg" />
            <span class="card-text">Immerse yourself in Valu Social</span>
          </div>
          <div 
            v-if="visibleCards.staking" 
            key="staking"
            class="feature-card staking-card"
          >
            <button class="card-close" @click.stop="dismissCard('staking')">
              <UIcon name="ph:x" class="w-4 h-4" />
            </button>
            <span class="card-text">Start staking for rewards</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Action buttons -->
    <div class="action-buttons">
      <button 
        class="action-btn transfer-btn"
        @click="openTransfer"
      >
        Transfer
      </button>
      <button 
        class="action-btn buysell-btn"
        @click="openBuySell"
      >
        Buy & sell
      </button>
    </div>

    <!-- Bottom navigation -->
    <BottomNavBar />
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from "@/store/wallet.store"
import BottomNavBar from "@/components/wallet/BottomNavBar.vue"

// Import crypto logos
import vrscIcon from "@/assets/cryptologo/default/btc/vrsc/vrsc_dark.svg"
import btcIcon from "@/assets/cryptologo/default/btc/btc/btc_dark.svg"
import ethIcon from "@/assets/cryptologo/default/web3/eth/eth_dark.svg"

const walletStore = useWalletStore()
const router = useRouter()

const hideAmounts = ref(false)
const totalBalance = ref("0.00")

// Carousel drag scrolling
const cardsScrollRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)
const startX = ref(0)
const scrollLeft = ref(0)

onMounted(() => {
  const slider = document.querySelector('.cards-scroll') as HTMLElement
  if (slider) {
    cardsScrollRef.value = slider
    
    slider.addEventListener('mousedown', startDrag)
    slider.addEventListener('mousemove', drag)
    slider.addEventListener('mouseup', endDrag)
    slider.addEventListener('mouseleave', endDrag)
    
    // Touch events for mobile
    slider.addEventListener('touchstart', startDragTouch, { passive: true })
    slider.addEventListener('touchmove', dragTouch, { passive: false })
    slider.addEventListener('touchend', endDrag)
  }
})

const startDrag = (e: MouseEvent) => {
  if (!cardsScrollRef.value) return
  isDragging.value = true
  startX.value = e.pageX - cardsScrollRef.value.offsetLeft
  scrollLeft.value = cardsScrollRef.value.scrollLeft
}

const startDragTouch = (e: TouchEvent) => {
  if (!cardsScrollRef.value) return
  isDragging.value = true
  startX.value = e.touches[0].pageX - cardsScrollRef.value.offsetLeft
  scrollLeft.value = cardsScrollRef.value.scrollLeft
}

const drag = (e: MouseEvent) => {
  if (!isDragging.value || !cardsScrollRef.value) return
  e.preventDefault()
  const x = e.pageX - cardsScrollRef.value.offsetLeft
  const walk = (x - startX.value) * 1.5 // Scroll speed multiplier
  cardsScrollRef.value.scrollLeft = scrollLeft.value - walk
}

const dragTouch = (e: TouchEvent) => {
  if (!isDragging.value || !cardsScrollRef.value) return
  const x = e.touches[0].pageX - cardsScrollRef.value.offsetLeft
  const walk = (x - startX.value) * 1.5
  cardsScrollRef.value.scrollLeft = scrollLeft.value - walk
}

const endDrag = () => {
  isDragging.value = false
}

// Track visible cards for dismissal animation
const visibleCards = ref({
  proof: true,
  social: true,
  staking: true
})

// Default assets
const assets = ref([
  {
    name: "Verus",
    symbol: "VRSC",
    balance: "0.0000",
    fiatValue: 0,
    icon: vrscIcon
  },
  {
    name: "Bitcoin",
    symbol: "BTC",
    balance: "0.0000",
    fiatValue: 0,
    icon: btcIcon
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    balance: "0.0000",
    fiatValue: 0,
    icon: ethIcon
  }
])

const toggleHideAmounts = () => {
  hideAmounts.value = !hideAmounts.value
}

const addCurrency = () => {
  // TODO: Navigate to add currency screen
  console.log("Add currency")
}

const openAssetDetails = (asset: any) => {
  // TODO: Navigate to asset details
  console.log("Open asset:", asset.symbol)
}

const dismissCard = (card: string) => {
  if (card in visibleCards.value) {
    visibleCards.value[card as keyof typeof visibleCards.value] = false
  }
}

const openTransfer = () => {
  // TODO: Navigate to transfer screen
  console.log("Open transfer")
}

const openBuySell = () => {
  // TODO: Navigate to buy/sell screen
  console.log("Open buy/sell")
}

const formatCurrency = (value: number) => {
  return `$${value.toFixed(2)}`
}
</script>

<style scoped>
.wallet-main {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
}

.wallet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
}

.balance-section {
  display: flex;
  align-items: baseline;
}

.currency-symbol {
  font-size: 20px;
  font-weight: 400;
  color: #1f2937;
  margin-right: 2px;
}

.balance-value {
  font-size: 36px;
  font-weight: 700;
  color: #1f2937;
  letter-spacing: -1px;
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

.asset-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
  scrollbar-width: thin;
  scrollbar-color: #e5e7eb transparent;
}

.asset-list::-webkit-scrollbar {
  width: 4px;
}

.asset-list::-webkit-scrollbar-track {
  background: transparent;
}

.asset-list::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 4px;
}

.asset-list::-webkit-scrollbar-thumb:hover {
  background: #d1d5db;
}

.asset-item {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
}

.asset-item:hover {
  background: #f9fafb;
  margin: 0 -16px;
  padding: 16px;
}

.asset-item:last-child {
  border-bottom: none;
}

.asset-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
}

.asset-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.asset-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.asset-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.asset-balance {
  font-size: 14px;
  color: #6b7280;
}

.asset-value {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.feature-cards {
  padding: 16px 0;
  overflow: visible;
}

.cards-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  scroll-behavior: smooth;
  cursor: grab;
  user-select: none;
}

.cards-scroll:active {
  cursor: grabbing;
}

.cards-scroll::-webkit-scrollbar {
  display: none;
}

.cards-inner {
  display: inline-flex;
  gap: 12px;
  padding-left: 20px;
  padding-right: 20px;
}

/* Card slide animation */
.card-slide-enter-active,
.card-slide-leave-active {
  transition: all 0.3s ease;
}

.card-slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.card-slide-leave-to {
  opacity: 0;
  transform: translateX(-30px) scale(0.9);
}

.card-slide-move {
  transition: transform 0.3s ease;
}

.feature-card {
  position: relative;
  flex-shrink: 0;
  width: 140px;
  height: 100px;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  scroll-snap-align: start;
  overflow: hidden;
}

.card-close {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.2);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
}

.card-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
}

.card-text {
  font-size: 13px;
  font-weight: 600;
  color: white;
  line-height: 1.3;
}

.proof-card {
  background: linear-gradient(135deg, #14C4E9 0%, #3b82f6 100%);
}

.social-card {
  background: linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%);
}

.staking-card {
  background: #e5e7eb;
}

.staking-card .card-text {
  color: #1f2937;
}

.action-buttons {
  display: flex;
  gap: 12px;
  padding: 12px 24px;
  justify-content: center;
}

.action-btn {
  flex: 0 1 auto;
  min-width: 140px;
  border-radius: 50px !important;
  font-weight: 600;
  padding: 14px 28px !important;
  font-size: 15px !important;
}

.transfer-btn {
  background: #e8f7fa !important;
  border: 1.5px solid #b8e8f0 !important;
  color: #14C4E9 !important;
  border-radius: 50px !important;
}

.transfer-btn:hover {
  background: #d0f0f5 !important;
}

.buysell-btn {
  background: linear-gradient(135deg, #5BCFED 0%, #4ABFDD 100%) !important;
  border: none !important;
  box-shadow: 0 2px 8px rgba(20, 196, 233, 0.3);
}

.buysell-btn,
.buysell-btn span,
.buysell-btn:deep(*) {
  color: #ffffff !important;
}

.buysell-btn:hover {
  background: linear-gradient(135deg, #4ABFDD 0%, #3AAFCD 100%) !important;
}
</style>

