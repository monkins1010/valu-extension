/**
 * Assets Module - Placeholder
 * 
 * This module will manage asset configuration and balances:
 * - Native coins (VRSC, BTC, SOL, etc.)
 * - Tokens (ERC20, SPL, Verus tokens)
 * - Asset prices and metadata
 * - Balance fetching and caching
 * 
 * Key functionality to implement:
 * - Asset registry from cryptoassets package
 * - Balance polling per account
 * - Price feeds integration
 * - Custom token addition
 * - Asset enable/disable per account
 */

export interface Asset {
  code: string
  name: string
  chain: string
  type: 'native' | 'erc20' | 'token'
  contractAddress?: string
  decimals: number
  icon?: string
  enabled: boolean
  feeAsset?: string
}

export interface AssetBalance {
  assetCode: string
  accountId: string
  balance: string
  fiatValue: string
  lastUpdated: number
}

export interface AssetsState {
  assets: Record<string, Asset>
  balances: Record<string, AssetBalance>
  prices: Record<string, number>
  lastPriceUpdate: number
}

// Placeholder for assets store module
export const assetsModule = {
  // Will be implemented when migrating from Liquality wallet
}
