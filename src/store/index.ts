/**
 * Valu Wallet - Store Entry Point
 * 
 * This module re-exports all Pinia stores for centralized access.
 * Follows the Liquality wallet structure for multi-network wallet support.
 * 
 * Store Structure:
 * - wallet.store.ts - Core wallet state (unlock, networks, accounts)
 * - options.store.ts - User preferences and settings
 * - request.store.ts - dApp request handling
 * 
 * Future stores (to be migrated from Liquality wallet):
 * - modules/accounts.ts - Account management per network
 * - modules/transactions.ts - Transaction history and pending
 * - modules/swaps.ts - Swap/DeFi operations
 * - modules/identities.ts - Verus ID management
 * - modules/assets.ts - Asset configuration and balances
 */

export { useWalletStore } from "@/store/wallet.store"
export { useOptionsStore } from "@/store/options.store"
export { useRequestStore } from "@/store/request.store"
