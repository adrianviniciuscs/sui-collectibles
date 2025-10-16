// Contract configuration
export const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID || '0x...'
export const STATS_ID = import.meta.env.VITE_STATS_ID || '0x...'
export const CLOCK_ID = import.meta.env.VITE_CLOCK_ID || '0x6'

// Rarity levels
export const RARITY = {
    COMMON: 0,
    RARE: 1,
    EPIC: 2,
    LEGENDARY: 3,
} as const

export const RARITY_NAMES = {
    [RARITY.COMMON]: 'Common',
    [RARITY.RARE]: 'Rare',
    [RARITY.EPIC]: 'Epic',
    [RARITY.LEGENDARY]: 'Legendary',
} as const

export const RARITY_COLORS = {
    [RARITY.COMMON]: 'bg-gray-400 text-gray-900',
    [RARITY.RARE]: 'bg-blue-400 text-blue-900',
    [RARITY.EPIC]: 'bg-purple-400 text-purple-900',
    [RARITY.LEGENDARY]: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
} as const

export const RARITY_DESCRIPTIONS = {
    [RARITY.COMMON]: 'Found everywhere, but still valuable',
    [RARITY.RARE]: 'Harder to find, more prestigious',
    [RARITY.EPIC]: 'Extremely rare and powerful',
    [RARITY.LEGENDARY]: 'The ultimate collectible',
} as const

// Network configuration
export const NETWORK = import.meta.env.VITE_NETWORK || 'testnet'

export const EXPLORER_URLS = {
    mainnet: 'https://suiscan.xyz/mainnet',
    testnet: 'https://suiscan.xyz/testnet',
    devnet: 'https://suiscan.xyz/devnet',
} as const

export const getExplorerUrl = () => {
    return EXPLORER_URLS[NETWORK as keyof typeof EXPLORER_URLS] || EXPLORER_URLS.testnet
}
