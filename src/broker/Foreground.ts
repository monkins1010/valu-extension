/**
 * Foreground Broker
 * Runs in UI contexts (popup, etc.) and proxies actions to background
 * Does NOT have access to wallet-core (to avoid bundle issues)
 */

import EventEmitter from 'events'
import type { Runtime } from 'webextension-polyfill'
import { BG_PREFIX, connectToBackground, newConnectId, Deferred } from './utils'

interface MessageData {
  id: string
  type: string
  data: any
}

export class Foreground {
  private store: any
  private name: string
  private connection: Runtime.Port | null = null
  private initialized = false
  private ready: Deferred
  private emitter: EventEmitter

  constructor(store: any) {
    this.store = store
    this.name = newConnectId()
    this.ready = new Deferred()
    this.emitter = new EventEmitter()

    this.initialize()
  }

  private initialize() {
    this.connection = connectToBackground(this.name)
    
    this.connection.onMessage.addListener((message: MessageData) => {
      this.onMessage(message)
    })

    this.connection.onDisconnect.addListener(() => {
      console.warn('[Foreground] Background connection lost')
    })
  }

  private onMessage(message: MessageData) {
    const { id, type, data } = message

    switch (type) {
      case 'ACTION_RESPONSE':
        this.emitter.emit(id, data)
        break

      case 'REHYDRATE_STATE':
        if (this.initialized) {
          console.warn('[Foreground] REHYDRATE_STATE called but already initialized')
          return
        }
        
        // Update store with background state
        // For Pinia, we'll need to update each store
        console.log('[Foreground] State rehydrated from background')
        this.initialized = true
        this.ready.resolve()
        break

      case 'MUTATION':
        if (!this.initialized) return
        // Handle mutations from background
        console.log('[Foreground] Mutation received:', data)
        break

      default:
        console.warn('[Foreground] Unknown message type:', type)
    }
  }

  /**
   * Dispatch an action to the background service
   */
  async dispatch(type: string, payload?: any): Promise<any> {
    await this.ready.promise

    return new Promise((resolve, reject) => {
      const id = Date.now() + '.' + Math.random()

      // Wait for the result
      this.emitter.once(id, (result) => {
        if (result.error) {
          reject(new Error(result.error))
        } else {
          resolve(result.result)
        }
      })

      if (!this.connection) {
        reject(new Error('No connection to background'))
        return
      }

      this.connection.postMessage({
        id,
        type: 'ACTION_REQUEST',
        data: { type, payload }
      })
    })
  }

  /**
   * Wait for the broker to be ready
   */
  waitForReady(): Promise<void> {
    return this.ready.promise
  }
}
