import { useState } from 'react'
import { ConnectButton, useCurrentAccount } from '@mysten/dapp-kit'
import { Sparkles, Trophy, Zap, Star } from 'lucide-react'
import MintNFT from './components/MintNFT'
import MyNFTs from './components/MyNFTs'
import CollectionStats from './components/CollectionStats'
import Hero from './components/Hero'

function App() {
    const currentAccount = useCurrentAccount()
    const [activeTab, setActiveTab] = useState<'mint' | 'collection'>('mint')

    return (
        <div className="min-h-screen gradient-bg">
            {/* Navigation */}
            <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-br from-yellow-400 to-pink-500 p-2 rounded-xl">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">SuiCollectibles</h1>
                                <p className="text-sm text-white/70">Advanced NFT Platform</p>
                            </div>
                        </div>
                        <ConnectButton />
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {!currentAccount ? (
                    <Hero />
                ) : (
                    <div className="space-y-8">
                        {/* Stats Overview */}
                        <CollectionStats />

                        {/* Tab Navigation */}
                        <div className="flex space-x-4 border-b border-white/20">
                            <button
                                onClick={() => setActiveTab('mint')}
                                className={`px-6 py-3 font-semibold transition-all ${activeTab === 'mint'
                                        ? 'text-white border-b-2 border-blue-400'
                                        : 'text-white/60 hover:text-white/80'
                                    }`}
                            >
                                <div className="flex items-center space-x-2">
                                    <Zap className="w-5 h-5" />
                                    <span>Mint NFT</span>
                                </div>
                            </button>
                            <button
                                onClick={() => setActiveTab('collection')}
                                className={`px-6 py-3 font-semibold transition-all ${activeTab === 'collection'
                                        ? 'text-white border-b-2 border-purple-400'
                                        : 'text-white/60 hover:text-white/80'
                                    }`}
                            >
                                <div className="flex items-center space-x-2">
                                    <Trophy className="w-5 h-5" />
                                    <span>My Collection</span>
                                </div>
                            </button>
                        </div>

                        {/* Tab Content */}
                        <div className="animate-in fade-in duration-300">
                            {activeTab === 'mint' ? <MintNFT /> : <MyNFTs />}
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <footer className="mt-20 bg-black/20 backdrop-blur-md border-t border-white/20">
                <div className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-white font-bold mb-3 flex items-center space-x-2">
                                <Star className="w-5 h-5 text-yellow-400" />
                                <span>About</span>
                            </h3>
                            <p className="text-white/70 text-sm">
                                SuiCollectibles is an advanced NFT platform built on Sui blockchain,
                                featuring dynamic rarity systems and evolution mechanics.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-3">Features</h3>
                            <ul className="text-white/70 text-sm space-y-2">
                                <li>• 4 Rarity Levels</li>
                                <li>• NFT Evolution System</li>
                                <li>• Custom Attributes</li>
                                <li>• Collection Statistics</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-3">Links</h3>
                            <ul className="text-white/70 text-sm space-y-2">
                                <li>
                                    <a href="https://docs.sui.io" target="_blank" rel="noopener noreferrer"
                                        className="hover:text-white transition-colors">
                                        Sui Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                                        className="hover:text-white transition-colors">
                                        GitHub Repository
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-white/20 text-center text-white/60 text-sm">
                        <p>Built with ❤️ for Sui Bootcamp 2025</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
