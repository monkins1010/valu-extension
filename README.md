# Valu Wallet

A secure, non-custodial crypto wallet browser extension powered by [Verus](https://verus.io/).

## About

Valu Wallet is a browser extension that enables you to manage your digital assets on the Verus blockchain. With VerusID integration, you can securely store, send, and receive cryptocurrency while maintaining full control of your private keys.

### Key Features

- 🔐 **Non-Custodial** - Your keys, your crypto. Private keys never leave your device
- 🆔 **VerusID Support** - Manage your decentralized identity and link it to your wallet
- 💸 **Send & Receive** - Easy transfers of VRSC and other Verus-based currencies
- 🔗 **DApp Integration** - Connect to decentralized applications seamlessly
- 🌐 **Multi-Network** - Support for mainnet and testnet environments
- 🔒 **Secure by Design** - Built with browser extension security best practices

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/valu-verse/valu-wallet.git
cd valu-wallet

# Install dependencies
npm install

# Build for Chrome
npm run build:chrome

# Build for Firefox
npm run build:firefox
```

### Loading the Extension

**Chrome:**
1. Navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `dist/chrome` folder

**Firefox:**
1. Navigate to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select any file in the `dist/firefox` folder

## Development

```bash
# Start development mode for Chrome
npm run dev:chrome

# Start development mode for Firefox
npm run dev:firefox

# Run linting
npm run lint

# Build for production
npm run build
```

## Tech Stack

- **Vue 3** - Composition API with TypeScript
- **Vite** - Fast build tooling
- **Pinia** - State management
- **Nuxt UI** - Component library
- **Tailwind CSS** - Styling
- **Manifest V3** - Modern extension architecture

## Documentation

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for architecture details, folder structure, and development guidelines.

## Security

Valu Wallet takes security seriously:
- All sensitive data is encrypted at rest
- No analytics or tracking
- Open source for transparency
- Regular security audits

**Found a vulnerability?** Please report it responsibly by contacting us directly rather than opening a public issue.

## Contributing

We welcome contributions! Please read our contributing guidelines before submitting pull requests.

## License

[MIT License](LICENSE.md)

---

Built with ❤️ by [Valu](https://valu.earth/) | Powered by [Verus](https://verus.io/)
