<template>
  <div class="request-page">
    <!-- Header with logo -->
    <div class="request-header">
      <div class="logo-container">
        <img src="@/assets/customIcons/VerusIdLogo.svg" alt="VerusID" class="verusid-logo" />
      </div>
    </div>

    <!-- Request content -->
    <div class="request-content" v-if="currentRequest">
      <!-- Attestation Request -->
      <template v-if="currentRequest.type === 'attestation'">
        <div class="request-title-row">
          <UIcon name="ph:seal-check" class="title-icon" />
          <h2 class="request-title">Attestation Request</h2>
        </div>
        
        <p class="request-question">
          Would you like to accept an attestation from {{ (currentRequest as AttestationRequest).requester.name }}?
        </p>

        <div class="info-rows">
          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as AttestationRequest).requester.name }}</span>
              <span class="info-label">Requested by</span>
            </div>
            <button class="info-btn">
              <UIcon name="ph:info" class="w-5 h-5" />
            </button>
          </div>

          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as AttestationRequest).permissions.join(', ') }}</span>
              <span class="info-label">Permissions requested</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as AttestationRequest).systemName }}</span>
              <span class="info-label">System name</span>
            </div>
          </div>

          <div class="info-row" v-if="(currentRequest as AttestationRequest).signedOn">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as AttestationRequest).signedOn }}</span>
              <span class="info-label">Signed on</span>
            </div>
          </div>

          <div class="info-row clickable" v-if="(currentRequest as AttestationRequest).attestationDetails">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as AttestationRequest).attestationDetails?.title }}</span>
              <span class="info-label">{{ (currentRequest as AttestationRequest).attestationDetails?.description }}</span>
            </div>
            <UIcon name="ph:check-circle" class="w-6 h-6 text-gray-400" />
          </div>
        </div>
      </template>

      <!-- Claim Request -->
      <template v-else-if="currentRequest.type === 'claim'">
        <div class="request-title-row">
          <UIcon name="ph:certificate" class="title-icon" />
          <h2 class="request-title">Claim Received</h2>
        </div>
        
        <p class="request-question">
          You have received a claim from {{ (currentRequest as ClaimRequest).issuer.name }}
        </p>

        <div class="info-rows">
          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as ClaimRequest).issuer.name }}</span>
              <span class="info-label">Issued by</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as ClaimRequest).claimType }}</span>
              <span class="info-label">Claim type</span>
            </div>
          </div>
        </div>
      </template>

      <!-- Login Request -->
      <template v-else-if="currentRequest.type === 'login'">
        <div class="request-title-row">
          <UIcon name="ph:sign-in" class="title-icon" />
          <h2 class="request-title">Login Request</h2>
        </div>
        
        <p class="request-question">
          {{ (currentRequest as LoginRequest).siteName }} is requesting you to sign in
        </p>

        <div class="info-rows">
          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as LoginRequest).siteName }}</span>
              <span class="info-label">Website</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as LoginRequest).origin }}</span>
              <span class="info-label">Origin</span>
            </div>
          </div>

          <div class="info-row" v-if="(currentRequest as LoginRequest).permissions?.length">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as LoginRequest).permissions?.join(', ') }}</span>
              <span class="info-label">Permissions requested</span>
            </div>
          </div>
        </div>
      </template>

      <!-- Payment Request -->
      <template v-else-if="currentRequest.type === 'payment'">
        <div class="request-title-row">
          <UIcon name="ph:paper-plane-tilt" class="title-icon" />
          <h2 class="request-title">Payment Request</h2>
        </div>
        
        <p class="request-question">
          You are about to send a payment
        </p>

        <div class="payment-amount">
          <span class="amount">{{ (currentRequest as PaymentRequest).amount }}</span>
          <span class="currency">{{ (currentRequest as PaymentRequest).currency }}</span>
        </div>

        <div class="info-rows">
          <div class="info-row">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as PaymentRequest).recipient.name || (currentRequest as PaymentRequest).recipient.address }}</span>
              <span class="info-label">Recipient</span>
            </div>
          </div>

          <div class="info-row" v-if="(currentRequest as PaymentRequest).recipient.name">
            <div class="info-content">
              <span class="info-value address">{{ (currentRequest as PaymentRequest).recipient.address }}</span>
              <span class="info-label">Address</span>
            </div>
          </div>

          <div class="info-row" v-if="(currentRequest as PaymentRequest).memo">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as PaymentRequest).memo }}</span>
              <span class="info-label">Memo</span>
            </div>
          </div>

          <div class="info-row" v-if="(currentRequest as PaymentRequest).network">
            <div class="info-content">
              <span class="info-value">{{ (currentRequest as PaymentRequest).network }}</span>
              <span class="info-label">Network</span>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- No request state -->
    <div class="no-request" v-else>
      <UIcon name="ph:inbox" class="w-16 h-16 text-gray-400" />
      <p>No pending requests</p>
    </div>

    <!-- Login prompt overlay -->
    <div class="login-prompt" v-if="showLoginPrompt">
      <div class="login-prompt-content">
        <UIcon name="ph:lock-key" class="w-12 h-12 text-cyan-500" />
        <h3>Login Required</h3>
        <p>Please unlock your wallet to continue with this request.</p>
        <div class="login-prompt-actions">
          <button class="btn-cancel" @click="showLoginPrompt = false">
            BACK
          </button>
          <button class="btn-continue" @click="goToLogin">
            UNLOCK WALLET
          </button>
        </div>
      </div>
    </div>

    <!-- Action buttons -->
    <div class="request-actions" v-if="currentRequest && !showLoginPrompt">
      <button class="btn-cancel" @click="handleCancel">
        CANCEL
      </button>
      <button class="btn-continue" @click="handleContinue">
        CONTINUE
      </button>
    </div>

    <!-- Back button when no request -->
    <div class="request-actions" v-else-if="!currentRequest">
      <button class="btn-continue full-width" @click="goBack">
        GO BACK
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRequestStore } from '@/store/request.store'
import { useWalletStore } from '@/store/wallet.store'
import type { AttestationRequest, ClaimRequest, LoginRequest, PaymentRequest, WalletRequest } from '@/types/request'

const router = useRouter()
const route = useRoute()
const requestStore = useRequestStore()
const walletStore = useWalletStore()

const currentRequest = computed(() => requestStore.currentRequest)
const showLoginPrompt = ref(false)

// Parse request from route query params
function parseRequestFromRoute(): WalletRequest | null {
  const query = route.query
  
  const type = query.type as string
  if (!type) return null

  const baseRequest = {
    id: (query.id as string) || crypto.randomUUID(),
    timestamp: Date.now(),
    expiresAt: query.expiresAt ? parseInt(query.expiresAt as string) : undefined
  }

  switch (type) {
    case 'attestation':
      return {
        ...baseRequest,
        type: 'attestation',
        requester: {
          name: (query.requester as string) || 'Unknown',
          icon: (query.requesterIcon as string) || undefined
        },
        permissions: (query.permissions as string)?.split(',') || [],
        systemName: (query.system as string) || 'VRSC',
        signedOn: (query.signedOn as string) || undefined,
        attestationDetails: query.detailsTitle ? {
          title: query.detailsTitle as string,
          description: (query.detailsDesc as string) || ''
        } : undefined
      }

    case 'claim':
      return {
        ...baseRequest,
        type: 'claim',
        issuer: {
          name: (query.issuer as string) || 'Unknown',
          icon: (query.issuerIcon as string) || undefined
        },
        claimType: (query.claimType as string) || 'Unknown Claim',
        claimData: query.claimData ? JSON.parse(query.claimData as string) : {},
        signature: (query.signature as string) || undefined
      }

    case 'login':
      return {
        ...baseRequest,
        type: 'login',
        origin: (query.origin as string) || '',
        siteName: (query.siteName as string) || 'Unknown Site',
        siteIcon: (query.siteIcon as string) || undefined,
        challenge: (query.challenge as string) || undefined,
        permissions: (query.permissions as string)?.split(',') || []
      }

    case 'payment':
      return {
        ...baseRequest,
        type: 'payment',
        recipient: {
          address: (query.address as string) || '',
          name: (query.recipientName as string) || undefined,
          icon: (query.recipientIcon as string) || undefined
        },
        amount: (query.amount as string) || '0',
        currency: (query.currency as string) || 'VRSC',
        memo: (query.memo as string) || undefined,
        network: (query.network as string) || undefined
      }

    default:
      return null
  }
}

// Check for request data in route query or storage on mount
onMounted(async () => {
  // First try route query
  let request = parseRequestFromRoute()
  
  // If no request in route, check storage
  if (!request) {
    try {
      const result = await chrome.storage.local.get("pendingRequest")
      if (result.pendingRequest) {
        request = parseRequestFromStorage(result.pendingRequest)
      }
    } catch (err) {
      console.error("Error reading pending request:", err)
    }
  }
  
  if (request) {
    requestStore.addRequest(request)
    requestStore.setCurrentRequest(request)
  }
})

// Parse request from storage object
function parseRequestFromStorage(data: Record<string, unknown>): WalletRequest | null {
  const type = data.type as string
  if (!type) return null

  const baseRequest = {
    id: (data.id as string) || crypto.randomUUID(),
    timestamp: Date.now(),
    expiresAt: data.expiresAt ? parseInt(data.expiresAt as string) : undefined
  }

  switch (type) {
    case 'attestation':
      return {
        ...baseRequest,
        type: 'attestation',
        requester: {
          name: (data.requester as string) || 'Unknown',
          icon: (data.requesterIcon as string) || undefined
        },
        permissions: typeof data.permissions === 'string' 
          ? data.permissions.split(',') 
          : (data.permissions as string[]) || [],
        systemName: (data.system as string) || 'VRSC',
        signedOn: (data.signedOn as string) || undefined,
        attestationDetails: data.detailsTitle ? {
          title: data.detailsTitle as string,
          description: (data.detailsDesc as string) || ''
        } : undefined
      }

    case 'claim':
      return {
        ...baseRequest,
        type: 'claim',
        issuer: {
          name: (data.issuer as string) || 'Unknown',
          icon: (data.issuerIcon as string) || undefined
        },
        claimType: (data.claimType as string) || 'Unknown Claim',
        claimData: typeof data.claimData === 'string' ? JSON.parse(data.claimData) : (data.claimData || {}),
        signature: (data.signature as string) || undefined
      }

    case 'login':
      return {
        ...baseRequest,
        type: 'login',
        origin: (data.origin as string) || '',
        siteName: (data.siteName as string) || 'Unknown Site',
        siteIcon: (data.siteIcon as string) || undefined,
        challenge: (data.challenge as string) || undefined,
        permissions: typeof data.permissions === 'string'
          ? data.permissions.split(',')
          : (data.permissions as string[]) || []
      }

    case 'payment':
      return {
        ...baseRequest,
        type: 'payment',
        recipient: {
          address: (data.address as string) || '',
          name: (data.recipientName as string) || undefined,
          icon: (data.recipientIcon as string) || undefined
        },
        amount: (data.amount as string) || '0',
        currency: (data.currency as string) || 'VRSC',
        memo: (data.memo as string) || undefined,
        network: (data.network as string) || undefined
      }

    default:
      return null
  }
}

// Clear pending request from storage
async function clearPendingRequest() {
  try {
    await chrome.runtime.sendMessage({ type: "CLEAR_PENDING_REQUEST" })
  } catch (err) {
    console.error("Error clearing pending request:", err)
    // Fallback: clear directly
    await chrome.storage.local.remove("pendingRequest")
  }
}

function handleCancel() {
  if (currentRequest.value) {
    requestStore.rejectRequest(currentRequest.value.id)
  }
  
  // Clear the pending request from storage
  clearPendingRequest()
  
  // Close the window if it's a popup
  window.close()
}

function handleContinue() {
  // Check if user is logged in
  if (!walletStore.isUnlocked) {
    // Show login prompt
    showLoginPrompt.value = true
    return
  }
  
  processRequest()
}

function processRequest() {
  if (currentRequest.value) {
    // TODO: Process the request based on type
    // For now, just approve it
    requestStore.approveRequest(currentRequest.value.id)
  }
  
  // Clear the pending request from storage
  clearPendingRequest()
  
  // Close the window
  window.close()
}

function goToLogin() {
  // Store the current request ID so we can return to it
  const requestId = currentRequest.value?.id
  if (requestId) {
    sessionStorage.setItem('pendingRequestId', requestId)
  }
  
  // Navigate to onboarding/login
  router.push('/action-popup/wallet/onboarding')
}

function goBack() {
  window.close()
}
</script>

<style scoped>
.request-page {
  height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.request-page::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

.request-header {
  padding: 40px 20px 20px;
  display: flex;
  justify-content: center;
}

.logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.verusid-logo {
  height: 40px;
  width: auto;
  justify-content: center;
}

.request-content {
  flex: 1;
  padding: 0 20px;
}

.request-title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.title-icon {
  width: 24px;
  height: 24px;
  color: #22c55e;
}

.request-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.request-question {
  text-align: center;
  color: #4b5563;
  font-size: 14px;
  margin-bottom: 24px;
  line-height: 1.5;
}

.info-rows {
  display: flex;
  flex-direction: column;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid #e5e7eb;
}

.info-row.clickable {
  cursor: pointer;
}

.info-row.clickable:hover {
  background: #f9fafb;
  margin: 0 -20px;
  padding: 16px 20px;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.info-value {
  font-size: 15px;
  font-weight: 500;
  color: #1f2937;
}

.info-value.address {
  font-size: 12px;
  font-family: monospace;
  word-break: break-all;
}

.info-label {
  font-size: 12px;
  color: #9ca3af;
}

.info-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid #e5e7eb;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  cursor: pointer;
}

.info-btn:hover {
  background: #f3f4f6;
}

.payment-amount {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
}

.payment-amount .amount {
  font-size: 36px;
  font-weight: 700;
  color: #1f2937;
}

.payment-amount .currency {
  font-size: 18px;
  font-weight: 500;
  color: #6b7280;
}

.no-request {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: #9ca3af;
}

.request-actions {
  display: flex;
  gap: 16px;
  padding: 20px;
  border-top: 1px solid #e5e7eb;
}

.btn-cancel {
  flex: 1;
  padding: 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  border: none;
  color: #ef4444;
}

.btn-cancel:hover {
  background: #fef2f2;
}

.btn-continue {
  flex: 1;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: #22c55e;
  border: none;
  color: white;
}

.btn-continue:hover {
  background: #16a34a;
}

.btn-continue.full-width {
  flex: 1;
}

/* Login prompt overlay */
.login-prompt {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 100;
}

.login-prompt-content {
  background: white;
  border-radius: 16px;
  padding: 32px 24px;
  text-align: center;
  max-width: 300px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
}

.login-prompt-content h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 16px 0 8px;
}

.login-prompt-content p {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 24px;
  line-height: 1.5;
}

.login-prompt-actions {
  display: flex;
  gap: 12px;
}

.login-prompt-actions .btn-cancel {
  flex: 1;
}

.login-prompt-actions .btn-continue {
  flex: 1;
  background: #14C4E9;
}

.login-prompt-actions .btn-continue:hover {
  background: #11a8c9;
}
</style>
