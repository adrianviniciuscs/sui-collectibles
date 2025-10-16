import { useState } from 'react'
import { useSignAndExecuteTransaction, useSuiClient } from '@mysten/dapp-kit'
import { Transaction } from '@mysten/sui/transactions'
import { ArrowUp, Plus, Edit3, ExternalLink, Loader2 } from 'lucide-react'
import { PACKAGE_ID, CLOCK_ID, STATS_ID, RARITY_NAMES, RARITY_COLORS } from '../config/constants'

interface NFTCardProps {
    nft: any
}

export default function NFTCard({ nft }: NFTCardProps) {
    const [isUpgrading, setIsUpgrading] = useState(false)
    const [isAddingAttribute, setIsAddingAttribute] = useState(false)
    const [attributeKey, setAttributeKey] = useState('')
    const [attributeValue, setAttributeValue] = useState('')
    const [showAttributeForm, setShowAttributeForm] = useState(false)

    const { mutate: signAndExecute } = useSignAndExecuteTransaction()
    const suiClient = useSuiClient()

    const content = nft.data?.content as any
    const fields = content?.fields || {}

    const name = fields.name || 'Unnamed NFT'
    const description = fields.description || 'No description'
    const url = fields.url || 'https://via.placeholder.com/400'
    const rarity = fields.rarity ?? 0
    const level = fields.level || 1
    const edition = fields.edition || '?'

    const handleUpgrade = async () => {
        if (rarity >= 3) {
            alert('This NFT is already at max rarity (Legendary)!')
            return
        }

        setIsUpgrading(true)

        try {
            const tx = new Transaction()

            tx.moveCall({
                target: `${PACKAGE_ID}::meu_nft::upgrade_rarity`,
                arguments: [
                    tx.object(nft.data.objectId),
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
                        console.log('Upgrade successful!', result)
                        await suiClient.waitForTransaction({
                            digest: result.digest,
                        })
                        setIsUpgrading(false)
                        window.location.reload() // Refresh to show updated NFT
                    },
                    onError: (error) => {
                        console.error('Upgrade failed:', error)
                        alert('Failed to upgrade: ' + error.message)
                        setIsUpgrading(false)
                    },
                }
            )
        } catch (error: any) {
            console.error('Error:', error)
            alert('Error: ' + error.message)
            setIsUpgrading(false)
        }
    }

    const handleAddAttribute = async () => {
        if (!attributeKey || !attributeValue) {
            alert('Please fill in both key and value')
            return
        }

        setIsAddingAttribute(true)

        try {
            const tx = new Transaction()

            tx.moveCall({
                target: `${PACKAGE_ID}::meu_nft::add_attribute`,
                arguments: [
                    tx.object(nft.data.objectId),
                    tx.pure.string(attributeKey),
                    tx.pure.string(attributeValue),
                    tx.object(CLOCK_ID),
                ],
            })

            signAndExecute(
                {
                    transaction: tx,
                },
                {
                    onSuccess: async (result) => {
                        console.log('Attribute added!', result)
                        await suiClient.waitForTransaction({
                            digest: result.digest,
                        })
                        setIsAddingAttribute(false)
                        setShowAttributeForm(false)
                        setAttributeKey('')
                        setAttributeValue('')
                        window.location.reload()
                    },
                    onError: (error) => {
                        console.error('Add attribute failed:', error)
                        alert('Failed to add attribute: ' + error.message)
                        setIsAddingAttribute(false)
                    },
                }
            )
        } catch (error: any) {
            console.error('Error:', error)
            alert('Error: ' + error.message)
            setIsAddingAttribute(false)
        }
    }

    return (
        <div className="card group hover:scale-105 transition-transform duration-300">
            {/* NFT Image */}
            <div className="relative overflow-hidden rounded-xl mb-4">
                <img
                    src={url}
                    alt={name}
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/400x400?text=NFT'
                    }}
                />
                {/* Rarity Badge */}
                <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${RARITY_COLORS[rarity as keyof typeof RARITY_COLORS]}`}>
                        {RARITY_NAMES[rarity as keyof typeof RARITY_NAMES]}
                    </span>
                </div>
                {/* Edition Badge */}
                <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/50 text-white">
                        #{edition}
                    </span>
                </div>
            </div>

            {/* NFT Info */}
            <h3 className="text-xl font-bold text-white mb-2 truncate">{name}</h3>
            <p className="text-white/60 text-sm mb-4 line-clamp-2">{description}</p>

            {/* Level Info */}
            <div className="flex items-center justify-between mb-4 p-3 bg-white/5 rounded-lg">
                <span className="text-white/70 text-sm">Level</span>
                <span className="text-white font-bold">{level}</span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
                <button
                    onClick={handleUpgrade}
                    disabled={isUpgrading || rarity >= 3}
                    className="btn-secondary w-full flex items-center justify-center space-x-2 text-sm"
                >
                    {isUpgrading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Upgrading...</span>
                        </>
                    ) : (
                        <>
                            <ArrowUp className="w-4 h-4" />
                            <span>{rarity >= 3 ? 'Max Rarity' : 'Upgrade Rarity'}</span>
                        </>
                    )}
                </button>

                {!showAttributeForm ? (
                    <button
                        onClick={() => setShowAttributeForm(true)}
                        className="btn-secondary w-full flex items-center justify-center space-x-2 text-sm"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Attribute</span>
                    </button>
                ) : (
                    <div className="space-y-2 p-3 bg-white/5 rounded-lg">
                        <input
                            type="text"
                            value={attributeKey}
                            onChange={(e) => setAttributeKey(e.target.value)}
                            placeholder="Key (e.g., element)"
                            className="input-field text-sm py-2"
                        />
                        <input
                            type="text"
                            value={attributeValue}
                            onChange={(e) => setAttributeValue(e.target.value)}
                            placeholder="Value (e.g., fire)"
                            className="input-field text-sm py-2"
                        />
                        <div className="flex space-x-2">
                            <button
                                onClick={handleAddAttribute}
                                disabled={isAddingAttribute}
                                className="btn-primary flex-1 text-sm py-2"
                            >
                                {isAddingAttribute ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Add'}
                            </button>
                            <button
                                onClick={() => {
                                    setShowAttributeForm(false)
                                    setAttributeKey('')
                                    setAttributeValue('')
                                }}
                                className="btn-secondary flex-1 text-sm py-2"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                <a
                    href={`https://suiscan.xyz/testnet/object/${nft.data.objectId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full flex items-center justify-center space-x-2 text-sm"
                >
                    <ExternalLink className="w-4 h-4" />
                    <span>View on Explorer</span>
                </a>
            </div>
        </div>
    )
}
