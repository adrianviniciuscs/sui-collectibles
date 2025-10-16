import { Sparkles, Zap, Trophy, Shield } from 'lucide-react'

export default function Hero() {
    return (
        <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="card text-center py-16 mb-8">
                <div className="mb-6 flex justify-center">
                    <div className="bg-gradient-to-br from-yellow-400 to-pink-500 p-4 rounded-2xl animate-float">
                        <Sparkles className="w-16 h-16 text-white" />
                    </div>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                    Welcome to SuiCollectibles
                </h1>
                <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                    The most advanced NFT collection platform on Sui blockchain.
                    Mint, evolve, and customize your unique digital collectibles.
                </p>
                <p className="text-lg text-white/60 mb-8">
                    Connect your wallet to get started! 👆
                </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card text-center">
                    <div className="bg-blue-500/20 p-3 rounded-xl w-fit mx-auto mb-4">
                        <Zap className="w-8 h-8 text-blue-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Dynamic Rarity</h3>
                    <p className="text-white/60 text-sm">
                        4 rarity levels from Common to Legendary
                    </p>
                </div>

                <div className="card text-center">
                    <div className="bg-purple-500/20 p-3 rounded-xl w-fit mx-auto mb-4">
                        <Trophy className="w-8 h-8 text-purple-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">NFT Evolution</h3>
                    <p className="text-white/60 text-sm">
                        Upgrade your NFTs to higher rarities
                    </p>
                </div>

                <div className="card text-center">
                    <div className="bg-pink-500/20 p-3 rounded-xl w-fit mx-auto mb-4">
                        <Sparkles className="w-8 h-8 text-pink-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Custom Attributes</h3>
                    <p className="text-white/60 text-sm">
                        Add up to 50 unique attributes per NFT
                    </p>
                </div>

                <div className="card text-center">
                    <div className="bg-green-500/20 p-3 rounded-xl w-fit mx-auto mb-4">
                        <Shield className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Secure & Fast</h3>
                    <p className="text-white/60 text-sm">
                        Built on Sui's high-performance blockchain
                    </p>
                </div>
            </div>

            {/* How It Works */}
            <div className="card">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">How It Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                            1
                        </div>
                        <h3 className="text-white font-semibold mb-2">Connect Wallet</h3>
                        <p className="text-white/60 text-sm">
                            Connect your Sui wallet to interact with the platform
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                            2
                        </div>
                        <h3 className="text-white font-semibold mb-2">Mint Your NFT</h3>
                        <p className="text-white/60 text-sm">
                            Create your unique collectible with custom metadata
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                            3
                        </div>
                        <h3 className="text-white font-semibold mb-2">Evolve & Trade</h3>
                        <p className="text-white/60 text-sm">
                            Upgrade rarity, add attributes, and showcase your collection
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
