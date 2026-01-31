/**
 * Valu Wallet SDK
 * 
 * This library allows websites to communicate with the Valu Wallet browser extension.
 * Include this script on your website to send deep link requests to the wallet.
 * 
 * Usage:
 *   const valu = new ValuWallet('YOUR_EXTENSION_ID');
 *   
 *   // Check if wallet is installed
 *   const isInstalled = await valu.isInstalled();
 *   
 *   // Send an attestation request
 *   await valu.requestAttestation({
 *     requester: 'MyApp@',
 *     permissions: ['View your chosen identity'],
 *     systemName: 'VRSC'
 *   });
 */

class ValuWallet {
  constructor(extensionId) {
    this.extensionId = extensionId;
  }

  /**
   * Check if the Valu Wallet extension is installed and available
   */
  async isInstalled() {
    try {
      const response = await this._sendMessage({ type: 'VALU_PING' });
      return response?.installed === true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Get the extension version
   */
  async getVersion() {
    try {
      const response = await this._sendMessage({ type: 'VALU_PING' });
      return response?.version || null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Request an attestation from the user
   * @param {Object} options
   * @param {string} options.requester - Name of the requester (e.g., "MyApp@")
   * @param {string[]} options.permissions - List of permissions requested
   * @param {string} options.systemName - System name (e.g., "VRSC")
   * @param {Object} [options.attestationDetails] - Optional attestation details
   */
  async requestAttestation(options) {
    const data = {
      type: 'attestation',
      id: this._generateId(),
      requester: options.requester,
      permissions: options.permissions?.join(',') || '',
      system: options.systemName || 'VRSC',
      signedOn: new Date().toLocaleString(),
    };

    if (options.attestationDetails) {
      data.detailsTitle = options.attestationDetails.title;
      data.detailsDesc = options.attestationDetails.description;
    }

    return this._sendMessage({ type: 'VALU_REQUEST', data });
  }

  /**
   * Send a claim to the user's wallet
   * @param {Object} options
   * @param {string} options.issuer - Name of the claim issuer
   * @param {string} options.claimType - Type of claim
   * @param {Object} options.claimData - Claim data object
   * @param {string} [options.signature] - Optional signature
   */
  async sendClaim(options) {
    const data = {
      type: 'claim',
      id: this._generateId(),
      issuer: options.issuer,
      claimType: options.claimType,
      claimData: JSON.stringify(options.claimData || {}),
      signature: options.signature || '',
    };

    return this._sendMessage({ type: 'VALU_REQUEST', data });
  }

  /**
   * Request a login from the user
   * @param {Object} options
   * @param {string} options.siteName - Name of the website
   * @param {string} [options.challenge] - Challenge string to sign
   * @param {string[]} [options.permissions] - Permissions requested
   */
  async requestLogin(options) {
    const data = {
      type: 'login',
      id: this._generateId(),
      origin: window.location.origin,
      siteName: options.siteName || window.location.hostname,
      challenge: options.challenge || '',
      permissions: options.permissions?.join(',') || '',
    };

    return this._sendMessage({ type: 'VALU_REQUEST', data });
  }

  /**
   * Request a payment from the user
   * @param {Object} options
   * @param {string} options.address - Recipient address
   * @param {string} options.amount - Amount to send
   * @param {string} options.currency - Currency (e.g., "VRSC", "ETH")
   * @param {string} [options.recipientName] - Optional recipient name
   * @param {string} [options.memo] - Optional memo
   * @param {string} [options.network] - Optional network
   */
  async requestPayment(options) {
    const data = {
      type: 'payment',
      id: this._generateId(),
      address: options.address,
      amount: options.amount,
      currency: options.currency || 'VRSC',
      recipientName: options.recipientName || '',
      memo: options.memo || '',
      network: options.network || '',
    };

    return this._sendMessage({ type: 'VALU_REQUEST', data });
  }

  /**
   * Send a message to the extension
   * @private
   */
  _sendMessage(message) {
    return new Promise((resolve, reject) => {
      if (!chrome?.runtime?.sendMessage) {
        reject(new Error('Chrome runtime not available'));
        return;
      }

      chrome.runtime.sendMessage(this.extensionId, message, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        resolve(response);
      });
    });
  }

  /**
   * Generate a unique request ID
   * @private
   */
  _generateId() {
    return 'req_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
  }
}

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ValuWallet;
} else if (typeof window !== 'undefined') {
  window.ValuWallet = ValuWallet;
}
