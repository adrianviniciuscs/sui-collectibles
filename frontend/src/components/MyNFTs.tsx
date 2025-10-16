import { useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit'
import { Trophy, Loader2 } from 'lucide-react'
import NFTCard from './NFTCard'

export default function MyNFTs() {
    const currentAccount = useCurrentAccount()

    const { data, isLoading, error } = useSuiClientQuery(
        'getOwnedObjects',
        {
            owner: currentAccount?.address || '',
            options: {
                showContent: true,
                showDisplay: true,
                showType: true,
            },
        },
        {
            enabled: !!currentAccount,
        }
    )

    // Filter for SuiCollectible NFTs
    const nfts = data?.data.filter((obj) => {
        const type = obj.data?.type
        return type?.includes('::meu_nft::SuiCollectible')
    }) || []

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <Loader2 className="w-12 h-12 text-white animate-spin" />
            </div>
        )
    }

    if (error) {
        return (
            <div className="card text-center py-12">
                <p className="text-red-400">Error loading NFTs: {error.message}</p>
            </div>
        )
    }

    if (nfts.length === 0) {
        return (
            <div className="card text-center py-16">
                <div className="bg-white/5 p-4 rounded-2xl w-fit mx-auto mb-4">
                    <Trophy className="w-16 h-16 text-white/30" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">No NFTs Yet</h3>
                <p className="text-white/60 mb-6">
                    You haven't minted any collectibles yet. Start by minting your first NFT!
                </p>
            </div>
        )
    }

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                    My Collection ({nfts.length})
                </h2>
                <p className="text-white/60">
                    Your unique NFT collectibles
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nfts.map((nft) => (
                    <NFTCard key={nft.data?.objectId} nft={nft} />
                ))}
            </div>
        </div>
    )
}
