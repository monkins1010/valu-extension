/**
 * Background Broker
 * Handles connections from UI contexts and coordinates store mutations
 * Runs in background service worker - has access to wallet-core
 */

import type { Store } from 'pinia'
import type { Runtime } from 'webextension-polyfill'
import { BG_PREFIX, handleConnection, getRootURL } from './utils'

interface MessageData {
  id: string
  type: string
  data: any
}

interface InternalConnection {
  port: Runtime.Port
  name: string
}

export class Background {
  private store: any // Pinia store
  private internalConnections: InternalConnection[] = []

  constructor(store: any) {
    this.store = store
    this.setupConnectionHandler()
    this.subscribeToMutations()
  }

  private setupConnectionHandler() {
    handleConnection((port) => {
      const { url } = port.sender || {}
      const isInternal = url?.startsWith(getRootURL())

      if (isInternal) {
        this.onInternalConnection(port)
      }
    })
  }

  private subscribeToMutations() {
    // TODO: Subscribe to Pinia store changes
    // For now, we'll handle actions directly
  }

  private onInternalConnection(port: Runtime.Port) {
    const connection: InternalConnection = {
      port,
      name: port.name || ''
    }

    this.internalConnections.push(connection)

    port.onMessage.addListener((message: MessageData) => {
      this.onInternalMessage(connection, message)
    })

    port.onDisconnect.addListener(() => {
      this.onDisconnect(connection)
    })

    // Send initial state
    this.sendState(connection)
  }

  private async onInternalMessage(connection: InternalConnection, message: MessageData) {
    const { id, type, data } = message

    switch (type) {
      case 'ACTION_REQUEST':
        await this.handleAction(connection, id, data)
        break

      case 'MUTATION':
        // Forward mutation to store
        // For Pinia, we'll handle this differently
        break

      default:
        console.warn('Unknown message type:', type)
    }
  }

  private async handleAction(connection: InternalConnection, id: string, data: any) {
    try {
      const { type, payload } = data
      console.log(`[Background] Handling action: ${type}`, payload)

      // Here we'll dispatch actions to the background store
      // which has access to wallet-core
      const result = await this.executeAction(type, payload)

      connection.port.postMessage({
        id,
        type: 'ACTION_RESPONSE',
        data: { result }
      })
    } catch (error: any) {
      console.error('[Background] Action error:', error)
      connection.port.postMessage({
        id,
        type: 'ACTION_RESPONSE',
        data: { error: error.message }
      })
    }
  }

  private async executeAction(type: string, payload: any): Promise<any> {
    // Dispatch to background store which has access to wallet-core
    if (this.store.dispatch) {
      return await this.store.dispatch(type, payload)
    }
    
    throw new Error(`No dispatcher available for action: ${type}`)
  }

  private async createWallet(payload: any): Promise<any> {
    // This is now handled by executeAction -> store.dispatch
    return await this.executeAction('CREATE_WALLET', payload)
  }

  private async unlockWallet(payload: any): Promise<any> {
    // This is now handled by executeAction -> store.dispatch
    return await this.executeAction('UNLOCK_WALLET', payload)
  }

  private sendState(connection: InternalConnection) {
    const state = this.store.state || {}
    connection.port.postMessage({
      type: 'REHYDRATE_STATE',
      data: state
    })
  }

  private sendMutation(connection: InternalConnection, mutation: any) {
    connection.port.postMessage({
      type: 'MUTATION',
      data: mutation
    })
  }

  private onDisconnect(connection: InternalConnection) {
    const index = this.internalConnections.indexOf(connection)
    if (index > -1) {
      this.internalConnections.splice(index, 1)
    }
  }
}
