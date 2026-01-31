/**
 * Broker Utility Functions
 * Adapted from Liquality wallet for MV3 compatibility
 */

import type { Runtime } from 'webextension-polyfill'

export const BG_PREFIX = 'BG_'

let connectionCounter = 0

export function newConnectId(): string {
  return `${Date.now()}.${++connectionCounter}`
}

export function removeConnectId(type: string): string {
  return type.replace(/^\d+\.\d+/, '')
}

export function connectToBackground(name: string): Runtime.Port {
  return chrome.runtime.connect({ name })
}

export function handleConnection(callback: (port: Runtime.Port) => void): void {
  chrome.runtime.onConnect.addListener(callback)
}

export function getRootURL(): string {
  return chrome.runtime.getURL('')
}

export class Deferred<T = void> {
  promise: Promise<T>
  resolve!: (value: T | PromiseLike<T>) => void
  reject!: (reason?: any) => void

  constructor() {
    this.promise = new Promise<T>((resolve, reject) => {
      this.resolve = resolve
      this.reject = reject
    })
  }
}
