import { useState } from 'react'
import { useSignAndExecuteTransaction, useSuiClient } from '@mysten/dapp-kit'
import { Transaction } from '@mysten/sui/transactions'
import { Sparkles, Upload, Loader2 } from 'lucide-react'
import { PACKAGE_ID, STATS_ID, CLOCK_ID, RARITY, RARITY_NAMES } from '../config/constants'

export default function MintNFT() {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [imageUrl, setImageUrl] = useState('')
    const [rarity, setRarity] = useState(RARITY.COMMON)
    const [isLoading, setIsLoading] = useState(false)
    const [txDigest, setTxDigest] = useState('')

    const { mutate: signAndExecute } = useSignAndExecuteTransaction()
    const suiClient = useSuiClient()

    const handleMint = async () => {
        if (!name || !description || !imageUrl) {
            alert('Please fill in all fields')
            return
        }

        setIsLoading(true)
        setTxDigest('')

        try {
            const tx = new Transaction()

            tx.moveCall({
                target: `${PACKAGE_ID}::meu_nft::mint`,
                arguments: [
                    tx.pure.string(name),
                    tx.pure.string(description),
                    tx.pure.string(imageUrl),
                    tx.pure.u8(rarity),
                    tx.object(CLOCK_ID),
                    tx.object(STATS_ID),
                ],
            })

            signAndExecute(
                {
                    transaction: tx,
                },
                {
                    onSuccess: async (result) => {
                        console.log('Mint successful!', result)
                        setTxDigest(result.digest)
                        // Wait for transaction to be confirmed
                        await suiClient.waitForTransaction({
                            digest: result.digest,
                        })
                        // Reset form
                        setName('')
                        setDescription('')
                        setImageUrl('')
                        setRarity(RARITY.COMMON)
                        setIsLoading(false)
                    },
                    onError: (error) => {
                        console.error('Mint failed:', error)
                        alert('Failed to mint NFT: ' + error.message)
                        setIsLoading(false)
                    },
                }
            )
        } catch (error: any) {
            console.error('Error:', error)
            alert('Error: ' + error.message)
            setIsLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="card">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Mint New NFT</h2>
                </div>

                <div className="space-y-4">
                    {/* Name Input */}
                    <div>
                        <label className="block text-white/80 font-semibold mb-2">
                            NFT Name *
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Dragon #001"
                            className="input-field"
                            disabled={isLoading}
                        />
                    </div>

                    {/* Description Input */}
                    <div>
                        <label className="block text-white/80 font-semibold mb-2">
                            Description *
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe your NFT..."
                            rows={4}
                            className="input-field resize-none"
                            disabled={isLoading}
                        />
                    </div>

                    {/* Image URL Input */}
                    <div>
                        <label className="block text-white/80 font-semibold mb-2">
                            Image URL *
                        </label>
                        <div className="relative">
                            <Upload className="absolute left-3 top-3.5 w-5 h-5 text-white/50" />
                            <input
                                type="url"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://example.com/image.png or ipfs://..."
                                className="input-field pl-11"
                                disabled={isLoading}
                            />
                        </div>
                        <p className="text-white/50 text-sm mt-1">
                            Use IPFS or any public HTTPS URL
                        </p>
                    </div>

                    {/* Rarity Selection */}
                    <div>
                        <label className="block text-white/80 font-semibold mb-2">
                            Initial Rarity *
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {Object.entries(RARITY).map(([key, value]) => (
                                <button
                                    key={value}
                                    onClick={() => setRarity(value)}
                                    disabled={isLoading}
                                    className={`p-3 rounded-xl border-2 transition-all ${rarity === value
                                            ? 'border-white bg-white/20 scale-105'
                                            : 'border-white/30 bg-white/5 hover:bg-white/10'
                                        }`}
                                >
                                    <div className="text-white font-semibold text-sm">
                                        {RARITY_NAMES[value as keyof typeof RARITY_NAMES]}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Image Preview */}
                    {imageUrl && (
                        <div>
                            <label className="block text-white/80 font-semibold mb-2">
                                Preview
                            </label>
                            <div className="bg-white/5 border border-white/20 rounded-xl p-4">
                                <img
                                    src={imageUrl}
                                    alt="NFT Preview"
                                    className="w-full h-64 object-cover rounded-lg"
                                    onError={(e) => {
                                        e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Invalid+Image+URL'
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Mint Button */}
                    <button
                        onClick={handleMint}
                        disabled={isLoading || !name || !description || !imageUrl}
                        className="btn-primary w-full flex items-center justify-center space-x-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Minting...</span>
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                <span>Mint NFT</span>
                            </>
                        )}
                    </button>

                    {/* Success Message */}
                    {txDigest && (
                        <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4">
                            <p className="text-green-400 font-semibold mb-2">
                                ✅ NFT Minted Successfully!
                            </p>
                            <a
                                href={`https://suiscan.xyz/testnet/tx/${txDigest}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:text-blue-300 text-sm underline"
                            >
                                View Transaction →
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
