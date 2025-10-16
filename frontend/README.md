# 🎨 SuiCollectibles Frontend

Modern and responsive React frontend for the SuiCollectibles NFT platform on Sui blockchain.

## ✨ Features

- 🎯 **Wallet Integration** - Connect with Sui wallets (Sui Wallet, Suiet, Ethos, etc.)
- 🖼️ **NFT Minting** - Create NFTs with custom metadata and rarity
- 📊 **Real-time Stats** - Live collection statistics from blockchain
- 🎨 **Beautiful UI** - Gradient backgrounds, animations, and responsive design
- ⚡ **Fast Transactions** - Optimized transaction handling with loading states
- 🔄 **NFT Evolution** - Upgrade NFT rarity directly from the UI
- ➕ **Custom Attributes** - Add attributes to your NFTs
- 🔗 **Explorer Integration** - Direct links to Sui explorers

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A Sui wallet (Sui Wallet browser extension recommended)

### Installation

```bash
cd frontend
npm install
```

### Configuration

1. Copy the environment example file:

```bash
cp .env.example .env
```

2. Update `.env` with your deployed contract addresses:

```env
# Network (devnet, testnet, or mainnet)
VITE_NETWORK=testnet

# Your deployed contract addresses
VITE_PACKAGE_ID=0xYOUR_PACKAGE_ID
VITE_STATS_ID=0xYOUR_STATS_OBJECT_ID

# Sui system clock (usually 0x6)
VITE_CLOCK_ID=0x6
```

### Development

```bash
# Start development server
npm run dev

# Access at http://localhost:5173
```

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Hero.tsx              # Landing page hero section
│   │   ├── MintNFT.tsx           # NFT minting form
│   │   ├── MyNFTs.tsx            # User's NFT collection
│   │   ├── NFTCard.tsx           # Individual NFT card with actions
│   │   └── CollectionStats.tsx   # Collection statistics display
│   ├── config/
│   │   └── constants.ts          # Contract addresses and constants
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # App entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── vite.config.ts                # Vite config
└── tailwind.config.js            # Tailwind CSS config
```

## 🎨 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **@mysten/dapp-kit** - Sui wallet integration
- **@mysten/sui** - Sui SDK
- **@tanstack/react-query** - Data fetching
- **lucide-react** - Icons

## 🔧 Configuration Files

### Vite Config (`vite.config.ts`)

Configures path aliases and React plugin.

### Tailwind Config (`tailwind.config.js`)

Custom theme with:
- Gradient animations
- Float animations
- Custom color palette
- Glassmorphism utilities

### TypeScript Config (`tsconfig.json`)

Strict mode enabled with path aliases for clean imports.

## 📱 Features Walkthrough

### 1. Wallet Connection

- Click "Connect Wallet" in the top right
- Select your preferred Sui wallet
- Approve the connection

### 2. Viewing Collection Stats

- See total minted NFTs
- View distribution by rarity
- Real-time blockchain data

### 3. Minting NFTs

1. Fill in NFT details:
   - Name
   - Description
   - Image URL (IPFS or HTTPS)
2. Select initial rarity level
3. Preview your NFT
4. Click "Mint NFT"
5. Approve transaction in wallet

### 4. Managing Your Collection

- View all your NFTs
- Upgrade rarity (increases level)
- Add custom attributes
- View on explorer
- Transfer to another address

## 🎯 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_NETWORK` | Sui network to use | `testnet` |
| `VITE_PACKAGE_ID` | Deployed package address | `0x123...` |
| `VITE_STATS_ID` | Collection stats object | `0x456...` |
| `VITE_CLOCK_ID` | Sui clock object | `0x6` |

## 🌐 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

```bash
# Build with base path
npm run build -- --base=/your-repo-name/

# Deploy dist folder to gh-pages branch
```

## 🔍 Troubleshooting

### Wallet Not Connecting

- Make sure you have a Sui wallet extension installed
- Try refreshing the page
- Clear browser cache

### Transaction Failing

- Check you have enough SUI for gas
- Verify contract addresses in `.env`
- Ensure you're on the correct network

### NFTs Not Loading

- Verify `VITE_PACKAGE_ID` is correct
- Check network connection
- Ensure wallet is connected

### Images Not Displaying

- Use HTTPS URLs or IPFS
- Verify URL is publicly accessible
- Check CORS settings

## 🎨 Customization

### Changing Theme Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Modifying Animations

Edit `tailwind.config.js` keyframes and animations sections.

### Customizing Components

All components are in `src/components/` - feel free to modify!

## 📝 Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Support

- [Sui Documentation](https://docs.sui.io)
- [Sui Discord](https://discord.gg/sui)
- [Sui dApp Kit Docs](https://sdk.mystenlabs.com/dapp-kit)

---

Built with ❤️ for the Sui Bootcamp 2025
