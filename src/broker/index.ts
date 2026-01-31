/**
 * Broker Entry Point
 * Determines whether to create Background or Foreground broker
 */

import { Background } from './Background'
import { Foreground } from './Foreground'

export function isBackgroundScript(): boolean {
  // In MV3, service workers don't have window object
  return typeof window === 'undefined' || !window.document
}

export function createBroker(store: any) {
  if (isBackgroundScript()) {
    console.log('[Broker] Initializing Background broker')
    return new Background(store)
  } else {
    console.log('[Broker] Initializing Foreground broker')
    return new Foreground(store)
  }
}

export { Background } from './Background'
export { Foreground } from './Foreground'
export * from './utils'
