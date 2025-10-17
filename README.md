# AI Contract Auditor - Abstract AGW dApp

A production-ready Next.js application for AI-powered contract analysis on Abstract L2, featuring Abstract Global Wallet integration.

## Features

- 🔐 **Abstract Global Wallet Integration** - Seamless authentication with email, social login, or passkeys
- 🤖 **AI Contract Analysis** - Automated red-flag detection and risk assessment
- 📊 **Comparative Analysis** - Compare clauses against industry standards
- 📖 **Jargon Simplification** - Translate legal terms to plain language
- ⚠️ **Ambiguity Detection** - Identify vague or contradictory clauses
- 💳 **Subscription Management** - Tiered plans with blockchain payments

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **React**: 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Web3**: Wagmi v2, Viem v2
- **Styling**: Tailwind CSS (standard classes only)
- **State Management**: React Query
- **Icons**: Heroicons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

\`\`\`bash
npm install
\`\`\`

3. Run the development server:

\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000)

## Abstract Integration

This dApp uses Abstract Global Wallet for:
- User authentication (email, social, passkeys)
- Smart contract wallet functionality
- Gasless transactions via account abstraction
- Cross-application wallet compatibility

### Chain Configuration

- **Network**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   └── analyze-contract/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── providers.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Dashboard.tsx
│   ├── UploadContract.tsx
│   ├── ContractList.tsx
│   └── SubscriptionPanel.tsx
└── package.json
\`\`\`

## Scaling Considerations

Built to scale to 100M+ users with:
- React Query for efficient data caching
- Optimized bundle size with dynamic imports
- Proper error boundaries and loading states
- CDN-ready static assets
- Abstract's native account abstraction

## License

MIT
