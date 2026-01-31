# Chainify Background Service Architecture

This document explains how to use chainify packages in the browser extension through the background service worker.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        UI Layer (Vue)                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  test-cryptoassets.vue or any component             │   │
│  │  - Uses useChainify() composable                    │   │
│  │  - Calls: chainify.getVerusNetworks()               │   │
│  │  - Calls: chainify.testVerusIntegration()           │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           │ chrome.runtime.sendMessage()     │
│                           ▼                                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Message: { type: 'CHAINIFY_*', payload }
                            │
┌───────────────────────────▼─────────────────────────────────┐
│              Background Service Worker                       │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  background/index.ts                                 │   │
│  │  - Receives message                                  │   │
│  │  - Routes to handleChainifyMessage()                │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           ▼                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  background/chainify-service.ts                      │   │
│  │  - Imports @chainify/* packages (CommonJS)          │   │
│  │  - Executes blockchain operations                   │   │
│  │  - Returns results                                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           │ Response: { success, data }      │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            │ sendResponse()
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    UI receives result                        │
│  - Updates reactive state                                    │
│  - Displays data to user                                     │
└─────────────────────────────────────────────────────────────┘
```

## Why This Architecture?

1. **CommonJS Compatibility**: Chainify packages are built as CommonJS modules. The background service worker has a Node.js-like environment that can import these directly.

2. **Browser Limitations**: The browser UI context with Vite cannot properly handle CommonJS `require()` calls and `module.exports`.

3. **Extension Best Practice**: Chrome MV3 extensions use service workers for background operations, which is the ideal place for blockchain/crypto operations.

## Implementation

### 1. Background Service (chainify-service.ts)

```typescript
// Uses dynamic imports to avoid build-time CommonJS issues
export async function getVerusNetworks() {
  const { VerusNetworks } = await import('@chainify/verus')
  return {
    testnet: VerusNetworks.verus_testnet,
    mainnet: VerusNetworks.verus
  }
}

export async function handleChainifyMessage(message) {
  switch (message.type) {
    case 'CHAINIFY_GET_NETWORKS':
      return { success: true, data: await getVerusNetworks() }
    // ... more handlers
  }
}
```

**Key Points:**
- Uses `await import()` to load chainify at runtime
- Avoids build-time CommonJS/ESM compatibility issues
- Runs in service worker with full Node.js polyfills

### 2. Background Router (background/index.ts)

```typescript
import { handleChainifyMessage } from './chainify-service'

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type?.startsWith('CHAINIFY_')) {
    handleChainifyMessage(message)
      .then(sendResponse)
      .catch(error => sendResponse({ success: false, error: error.message }))
    return true // Async response
  }
})
```

### 3. UI Composable (composables/useChainify.ts)

```typescript
export function useChainify() {
  async function getVerusNetworks() {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(
        { type: 'CHAINIFY_GET_NETWORKS' },
        (response) => {
          if (response.success) resolve(response.data)
          else reject(new Error(response.error))
        }
      )
    })
  }
  
  return { getVerusNetworks }
}
```

### 4. Vue Component Usage

```vue
<script setup>
import { useChainify } from '@/composables/useChainify'

const chainify = useChainify()

async function testChainify() {
  const networks = await chainify.getVerusNetworks()
  console.log('Networks:', networks)
}
</script>

<template>
  <button @click="testChainify">Test Chainify</button>
</template>
```

## Message Types

All chainify messages use the `CHAINIFY_` prefix:

- `CHAINIFY_GET_NETWORKS` - Get Verus network configurations
- `CHAINIFY_TEST_VERUS` - Run integration tests
- `CHAINIFY_CREATE_CLIENT` - Create a blockchain client
- `CHAINIFY_GET_ADDRESS` - Get wallet address
- `CHAINIFY_GET_BALANCE` - Get account balance
- `CHAINIFY_SEND_TRANSACTION` - Send transaction

## Adding New Operations

1. **Add handler in chainify-service.ts**:
```typescript
export async function getBalance(address: string, network: string) {
  // Implementation using chainify
  return balance
}
```

2. **Add case in handleChainifyMessage**:
```typescript
case 'CHAINIFY_GET_BALANCE':
  const balance = await getBalance(message.payload.address, message.payload.network)
  return { success: true, data: balance }
```

3. **Add method to useChainify composable**:
```typescript
async function getBalance(address: string, network: string) {
  return sendChainifyMessage('CHAINIFY_GET_BALANCE', { address, network })
}
```

4. **Use in component**:
```typescript
const balance = await chainify.getBalance('VRTq...', 'testnet')
```

## Testing

Run the test page:
1. Build: `npm run build:chrome`
2. Load extension in Chrome
3. Navigate to Test Cryptoassets page
4. Click "Chainify (Background Service)" tab
5. Click "Test Chainify" button
6. View results showing network configs and validation

## Files

- `src/background/chainify-service.ts` - Service worker chainify operations
- `src/background/index.ts` - Message routing
- `src/composables/useChainify.ts` - Vue composable for UI
- `src/ui/action-popup/pages/wallet/test-cryptoassets.vue` - Test page
