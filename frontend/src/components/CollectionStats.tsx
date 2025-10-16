import { useSuiClientQuery } from '@mysten/dapp-kit'
import { TrendingUp, Users, Sparkles, Award } from 'lucide-react'
import { STATS_ID } from '../config/constants'

export default function CollectionStats() {
    const { data, isLoading } = useSuiClientQuery('getObject', {
        id: STATS_ID,
        options: {
            showContent: true,
        },
    })

    const content = data?.data?.content as any
    const fields = content?.dataType === 'moveObject' ? content.fields : null

    const totalMinted = fields?.total_minted || 0
    const commonCount = fields?.common_count || 0
    const rareCount = fields?.rare_count || 0
    const epicCount = fields?.epic_count || 0
    const legendaryCount = fields?.legendary_count || 0

    const stats = [
        {
            icon: TrendingUp,
            label: 'Total Minted',
            value: totalMinted,
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'bg-blue-500/20',
        },
        {
            icon: Users,
            label: 'Common',
            value: commonCount,
            color: 'from-gray-400 to-gray-500',
            bgColor: 'bg-gray-500/20',
        },
        {
            icon: Sparkles,
            label: 'Rare',
            value: rareCount,
            color: 'from-blue-400 to-blue-600',
            bgColor: 'bg-blue-500/20',
        },
        {
            icon: Award,
            label: 'Epic',
            value: epicCount,
            color: 'from-purple-400 to-purple-600',
            bgColor: 'bg-purple-500/20',
        },
        {
            icon: Award,
            label: 'Legendary',
            value: legendaryCount,
            color: 'from-yellow-400 to-orange-500',
            bgColor: 'bg-yellow-500/20',
        },
    ]

    if (isLoading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="card animate-pulse">
                        <div className="h-20 bg-white/10 rounded"></div>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div>
            <div className="mb-4">
                <h2 className="text-2xl font-bold text-white mb-2">Collection Statistics</h2>
                <p className="text-white/60">Real-time stats from the blockchain</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div key={index} className="card group hover:scale-105 transition-transform">
                            <div className={`${stat.bgColor} p-3 rounded-xl w-fit mb-3`}>
                                <Icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} style={{ filter: 'none' }} />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-white/60 text-sm">{stat.label}</div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
