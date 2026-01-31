// Deep link request types for Valu Wallet

export type RequestType = 'attestation' | 'claim' | 'login' | 'payment'

export interface BaseRequest {
  id: string
  type: RequestType
  timestamp: number
  expiresAt?: number
}

export interface AttestationRequest extends BaseRequest {
  type: 'attestation'
  requester: {
    name: string      // e.g., "ValuLogin@"
    icon?: string
  }
  permissions: string[]  // e.g., ["View your chosen identity"]
  systemName: string     // e.g., "VRSC"
  signedOn?: string      // e.g., "12/6/2025, 2:38:00 PM"
  attestationDetails?: {
    title: string        // e.g., "Attestation Provisioning Request"
    description: string  // e.g., "View the Attestation Provisioning Request Details."
  }
}

export interface ClaimRequest extends BaseRequest {
  type: 'claim'
  issuer: {
    name: string
    icon?: string
  }
  claimType: string      // e.g., "Proof of Personhood", "KYC Verified"
  claimData: Record<string, unknown>
  signature?: string
}

export interface LoginRequest extends BaseRequest {
  type: 'login'
  origin: string         // Website requesting login
  siteName: string
  siteIcon?: string
  challenge?: string     // Challenge to sign for authentication
  permissions?: string[]
}

export interface PaymentRequest extends BaseRequest {
  type: 'payment'
  recipient: {
    address: string
    name?: string
    icon?: string
  }
  amount: string
  currency: string       // e.g., "VRSC", "ETH", "BTC"
  memo?: string
  network?: string
}

export type WalletRequest = AttestationRequest | ClaimRequest | LoginRequest | PaymentRequest

// Helper to parse deep link URL into a request
export function parseDeepLink(url: string): WalletRequest | null {
  try {
    const parsed = new URL(url)
    const params = parsed.searchParams
    
    const type = params.get('type') as RequestType
    if (!type) return null

    const baseRequest: BaseRequest = {
      id: params.get('id') || crypto.randomUUID(),
      type,
      timestamp: Date.now(),
      expiresAt: params.get('expiresAt') ? parseInt(params.get('expiresAt')!) : undefined
    }

    switch (type) {
      case 'attestation':
        return {
          ...baseRequest,
          type: 'attestation',
          requester: {
            name: params.get('requester') || 'Unknown',
            icon: params.get('requesterIcon') || undefined
          },
          permissions: params.get('permissions')?.split(',') || [],
          systemName: params.get('system') || 'VRSC',
          signedOn: params.get('signedOn') || undefined,
          attestationDetails: params.get('detailsTitle') ? {
            title: params.get('detailsTitle')!,
            description: params.get('detailsDesc') || ''
          } : undefined
        }

      case 'claim':
        return {
          ...baseRequest,
          type: 'claim',
          issuer: {
            name: params.get('issuer') || 'Unknown',
            icon: params.get('issuerIcon') || undefined
          },
          claimType: params.get('claimType') || 'Unknown Claim',
          claimData: params.get('claimData') ? JSON.parse(params.get('claimData')!) : {},
          signature: params.get('signature') || undefined
        }

      case 'login':
        return {
          ...baseRequest,
          type: 'login',
          origin: params.get('origin') || '',
          siteName: params.get('siteName') || 'Unknown Site',
          siteIcon: params.get('siteIcon') || undefined,
          challenge: params.get('challenge') || undefined,
          permissions: params.get('permissions')?.split(',') || []
        }

      case 'payment':
        return {
          ...baseRequest,
          type: 'payment',
          recipient: {
            address: params.get('address') || '',
            name: params.get('recipientName') || undefined,
            icon: params.get('recipientIcon') || undefined
          },
          amount: params.get('amount') || '0',
          currency: params.get('currency') || 'VRSC',
          memo: params.get('memo') || undefined,
          network: params.get('network') || undefined
        }

      default:
        return null
    }
  } catch (e) {
    console.error('Failed to parse deep link:', e)
    return null
  }
}

// Encode a request to a deep link URL
export function encodeDeepLink(request: WalletRequest, baseUrl: string = 'valu://'): string {
  const params = new URLSearchParams()
  
  params.set('type', request.type)
  params.set('id', request.id)
  if (request.expiresAt) params.set('expiresAt', request.expiresAt.toString())

  switch (request.type) {
    case 'attestation':
      params.set('requester', request.requester.name)
      if (request.requester.icon) params.set('requesterIcon', request.requester.icon)
      params.set('permissions', request.permissions.join(','))
      params.set('system', request.systemName)
      if (request.signedOn) params.set('signedOn', request.signedOn)
      if (request.attestationDetails) {
        params.set('detailsTitle', request.attestationDetails.title)
        params.set('detailsDesc', request.attestationDetails.description)
      }
      break

    case 'claim':
      params.set('issuer', request.issuer.name)
      if (request.issuer.icon) params.set('issuerIcon', request.issuer.icon)
      params.set('claimType', request.claimType)
      params.set('claimData', JSON.stringify(request.claimData))
      if (request.signature) params.set('signature', request.signature)
      break

    case 'login':
      params.set('origin', request.origin)
      params.set('siteName', request.siteName)
      if (request.siteIcon) params.set('siteIcon', request.siteIcon)
      if (request.challenge) params.set('challenge', request.challenge)
      if (request.permissions) params.set('permissions', request.permissions.join(','))
      break

    case 'payment':
      params.set('address', request.recipient.address)
      if (request.recipient.name) params.set('recipientName', request.recipient.name)
      if (request.recipient.icon) params.set('recipientIcon', request.recipient.icon)
      params.set('amount', request.amount)
      params.set('currency', request.currency)
      if (request.memo) params.set('memo', request.memo)
      if (request.network) params.set('network', request.network)
      break
  }

  return `${baseUrl}request?${params.toString()}`
}
