import { defineStore } from 'pinia'
import type { WalletRequest } from '@/types/request'

interface RequestState {
  pendingRequests: WalletRequest[]
  currentRequest: WalletRequest | null
  processedRequests: { id: string; approved: boolean; timestamp: number }[]
}

export const useRequestStore = defineStore('request', {
  state: (): RequestState => ({
    pendingRequests: [],
    currentRequest: null,
    processedRequests: []
  }),

  getters: {
    hasPendingRequests: (state) => state.pendingRequests.length > 0,
    pendingCount: (state) => state.pendingRequests.length
  },

  actions: {
    addRequest(request: WalletRequest) {
      // Check if request already exists
      if (this.pendingRequests.some(r => r.id === request.id)) {
        return false
      }
      
      // Check if already processed
      if (this.processedRequests.some(r => r.id === request.id)) {
        return false
      }

      this.pendingRequests.push(request)
      
      // If no current request, set this as current
      if (!this.currentRequest) {
        this.currentRequest = request
      }

      return true
    },

    setCurrentRequest(request: WalletRequest | null) {
      this.currentRequest = request
    },

    approveRequest(requestId: string) {
      const index = this.pendingRequests.findIndex(r => r.id === requestId)
      if (index !== -1) {
        this.pendingRequests.splice(index, 1)
        this.processedRequests.push({
          id: requestId,
          approved: true,
          timestamp: Date.now()
        })
      }

      // Move to next pending request or clear
      this.currentRequest = this.pendingRequests[0] || null
    },

    rejectRequest(requestId: string) {
      const index = this.pendingRequests.findIndex(r => r.id === requestId)
      if (index !== -1) {
        this.pendingRequests.splice(index, 1)
        this.processedRequests.push({
          id: requestId,
          approved: false,
          timestamp: Date.now()
        })
      }

      // Move to next pending request or clear
      this.currentRequest = this.pendingRequests[0] || null
    },

    clearProcessedHistory() {
      this.processedRequests = []
    }
  },

  persist: true
})
