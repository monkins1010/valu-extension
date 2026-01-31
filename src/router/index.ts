/**
 * Valu Wallet - Router Configuration
 * 
 * This file defines the main routing structure for the wallet.
 * Routes are organized by feature area matching the wallet folder structure.
 * 
 * Route Structure:
 * - /wallet - Main wallet view with tabs (Assets, Activity, NFTs)
 * - /wallet/onboarding - First-time setup flow
 * - /wallet/send - Send transaction flow
 * - /wallet/receive - Receive with QR code
 * - /wallet/swap - Swap/DeFi operations
 * - /wallet/settings - Wallet settings
 * - /wallet/identity - Verus ID management
 * - /request - dApp permission requests
 */

import type { RouteRecordRaw } from "vue-router"

// Core wallet routes (to be implemented)
export const walletRoutes: RouteRecordRaw[] = [
  // These routes will be added as components are migrated from Liquality wallet
]

// Export for use in Vue Router setup
export default walletRoutes
