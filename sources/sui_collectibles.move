/// # SuiCollectibles - Advanced NFT Collection System
/// 
/// A sophisticated NFT collection platform built on the Sui blockchain.
/// Features include:
/// - Dynamic rarity system (Common, Rare, Epic, Legendary)
/// - Extensible metadata and attributes
/// - Evolution/upgrade mechanics
/// - Collection statistics tracking
/// - Secure ownership and transfer mechanisms
/// - Display standard integration
///
/// ## Example Usage
/// ```move
/// // Mint a new NFT
/// mint(b"Dragon #001", b"Legendary fire-breathing dragon", b"https://...", LEGENDARY, ctx);
/// 
/// // Upgrade NFT rarity
/// upgrade_rarity(&mut nft);
/// 
/// // Add custom attributes
/// add_attribute(&mut nft, b"element", b"fire");
/// ```
module sui_collectibles::meu_nft {

    use sui::display;
    use std::string::{Self, String};
    use sui::package::{Self, Publisher};
    use sui::event;
    use sui::vec_map::{Self, VecMap};
    use sui::clock::{Self, Clock};

    // ========== Constants ==========

    /// Rarity levels
    const RARITY_COMMON: u8 = 0;
    const RARITY_RARE: u8 = 1;
    const RARITY_EPIC: u8 = 2;
    const RARITY_LEGENDARY: u8 = 3;

    /// Maximum number of attributes per NFT
    const MAX_ATTRIBUTES: u64 = 50;

    // ========== Error Codes ==========

    /// Trying to upgrade a Legendary NFT (already max rarity)
    const EMaxRarityReached: u64 = 1;
    
    /// Attribute limit exceeded
    const EAttributeLimitExceeded: u64 = 2;
    
    /// Not authorized to perform this action
    const ENotAuthorized: u64 = 3;
    
    /// Invalid rarity level
    const EInvalidRarity: u64 = 4;

    /// Attribute already exists
    const EAttributeExists: u64 = 5;

    // ========== Structs ==========

    /// One-Time-Witness for the module
    public struct MEU_NFT has drop {}

    /// Main NFT struct with advanced features
    public struct SuiCollectible has key, store {
        id: UID,
        /// Human-readable name
        name: String,
        /// Detailed description
        description: String,
        /// Image URL (IPFS or https)
        url: String,
        /// Rarity tier (0-3)
        rarity: u8,
        /// Creation timestamp
        created_at: u64,
        /// Last modification timestamp
        updated_at: u64,
        /// NFT creator address
        creator: address,
        /// Number of times upgraded
        level: u64,
        /// Custom attributes (key-value pairs)
        attributes: VecMap<String, String>,
        /// Edition number
        edition: u64,
    }

    /// Collection statistics tracker
    public struct CollectionStats has key {
        id: UID,
        /// Total NFTs minted
        total_minted: u64,
        /// NFTs by rarity
        common_count: u64,
        rare_count: u64,
        epic_count: u64,
        legendary_count: u64,
    }

    // ========== Events ==========

    /// Emitted when a new NFT is minted
    public struct NFTMinted has copy, drop {
        nft_id: ID,
        name: String,
        rarity: u8,
        creator: address,
        edition: u64,
    }

    /// Emitted when NFT rarity is upgraded
    public struct NFTUpgraded has copy, drop {
        nft_id: ID,
        old_rarity: u8,
        new_rarity: u8,
        new_level: u64,
    }

    /// Emitted when an attribute is added
    public struct AttributeAdded has copy, drop {
        nft_id: ID,
        key: String,
        value: String,
    }

    /// Emitted when NFT is burned
    public struct NFTBurned has copy, drop {
        nft_id: ID,
        name: String,
        rarity: u8,
    }

    // ========== Initialization ==========

    /// Module initializer - creates publisher and collection stats
    fun init(otw: MEU_NFT, ctx: &mut TxContext) {
        let publisher = package::claim(otw, ctx);
        
        // Create collection statistics tracker
        let stats = CollectionStats {
            id: object::new(ctx),
            total_minted: 0,
            common_count: 0,
            rare_count: 0,
            epic_count: 0,
            legendary_count: 0,
        };
        
        transfer::share_object(stats);
        transfer::public_transfer(publisher, ctx.sender());
    }

    // ========== Entry Functions ==========

    /// Mint a new NFT with specified rarity
    /// 
    /// # Arguments
    /// * `name` - NFT name
    /// * `description` - NFT description
    /// * `url` - Image URL
    /// * `rarity` - Rarity level (0-3)
    /// * `clock` - Sui clock for timestamps
    /// * `stats` - Shared collection statistics
    /// * `ctx` - Transaction context
    public entry fun mint(
        name: vector<u8>,
        description: vector<u8>,
        url: vector<u8>,
        rarity: u8,
        clock: &Clock,
        stats: &mut CollectionStats,
        ctx: &mut TxContext
    ) {
        assert!(rarity <= RARITY_LEGENDARY, EInvalidRarity);
        
        let timestamp = clock::timestamp_ms(clock);
        stats.total_minted = stats.total_minted + 1;
        
        // Update rarity counts
        if (rarity == RARITY_COMMON) {
            stats.common_count = stats.common_count + 1;
        } else if (rarity == RARITY_RARE) {
            stats.rare_count = stats.rare_count + 1;
        } else if (rarity == RARITY_EPIC) {
            stats.epic_count = stats.epic_count + 1;
        } else {
            stats.legendary_count = stats.legendary_count + 1;
        };
        
        let nft_id = object::new(ctx);
        let nft_id_copy = object::uid_to_inner(&nft_id);
        
        let nft = SuiCollectible {
            id: nft_id,
            name: string::utf8(name),
            description: string::utf8(description),
            url: string::utf8(url),
            rarity,
            created_at: timestamp,
            updated_at: timestamp,
            creator: ctx.sender(),
            level: 1,
            attributes: vec_map::empty(),
            edition: stats.total_minted,
        };
        
        event::emit(NFTMinted {
            nft_id: nft_id_copy,
            name: nft.name,
            rarity,
            creator: ctx.sender(),
            edition: stats.total_minted,
        });
        
        transfer::public_transfer(nft, ctx.sender());
    }

    /// Upgrade NFT rarity (requires ownership)
    public entry fun upgrade_rarity(
        nft: &mut SuiCollectible,
        clock: &Clock,
        stats: &mut CollectionStats,
    ) {
        assert!(nft.rarity < RARITY_LEGENDARY, EMaxRarityReached);
        
        let old_rarity = nft.rarity;
        nft.rarity = nft.rarity + 1;
        nft.level = nft.level + 1;
        nft.updated_at = clock::timestamp_ms(clock);
        
        // Update stats
        decrement_rarity_count(stats, old_rarity);
        increment_rarity_count(stats, nft.rarity);
        
        event::emit(NFTUpgraded {
            nft_id: object::uid_to_inner(&nft.id),
            old_rarity,
            new_rarity: nft.rarity,
            new_level: nft.level,
        });
    }

    /// Add a custom attribute to the NFT
    public entry fun add_attribute(
        nft: &mut SuiCollectible,
        key: vector<u8>,
        value: vector<u8>,
        clock: &Clock,
    ) {
        assert!(vec_map::size(&nft.attributes) < MAX_ATTRIBUTES, EAttributeLimitExceeded);
        
        let key_string = string::utf8(key);
        let value_string = string::utf8(value);
        
        assert!(!vec_map::contains(&nft.attributes, &key_string), EAttributeExists);
        
        vec_map::insert(&mut nft.attributes, key_string, value_string);
        nft.updated_at = clock::timestamp_ms(clock);
        
        event::emit(AttributeAdded {
            nft_id: object::uid_to_inner(&nft.id),
            key: key_string,
            value: value_string,
        });
    }

    /// Update NFT description
    public entry fun update_description(
        nft: &mut SuiCollectible,
        new_description: vector<u8>,
        clock: &Clock,
    ) {
        nft.description = string::utf8(new_description);
        nft.updated_at = clock::timestamp_ms(clock);
    }

    /// Update NFT image URL
    public entry fun update_url(
        nft: &mut SuiCollectible,
        new_url: vector<u8>,
        clock: &Clock,
    ) {
        nft.url = string::utf8(new_url);
        nft.updated_at = clock::timestamp_ms(clock);
    }

    /// Burn (destroy) an NFT
    public entry fun burn(
        nft: SuiCollectible,
        stats: &mut CollectionStats,
    ) {
        let SuiCollectible { 
            id, 
            name, 
            rarity,
            description: _,
            url: _,
            created_at: _,
            updated_at: _,
            creator: _,
            level: _,
            attributes: _,
            edition: _,
        } = nft;
        
        // Update stats
        decrement_rarity_count(stats, rarity);
        
        event::emit(NFTBurned {
            nft_id: object::uid_to_inner(&id),
            name,
            rarity,
        });
        
        object::delete(id);
    }

    /// Create and configure Display standard
    public entry fun create_display(
        publisher: &Publisher,
        ctx: &mut TxContext
    ) {
        let mut display = display::new_with_fields<SuiCollectible>(
            publisher,
            vector[
                string::utf8(b"name"),
                string::utf8(b"description"),
                string::utf8(b"image_url"),
                string::utf8(b"rarity"),
                string::utf8(b"level"),
                string::utf8(b"creator"),
                string::utf8(b"edition"),
                string::utf8(b"project_url"),
                string::utf8(b"link"),
            ],
            vector[
                string::utf8(b"{name}"),
                string::utf8(b"{description}"),
                string::utf8(b"{url}"),
                string::utf8(b"{rarity}"),
                string::utf8(b"Level {level}"),
                string::utf8(b"{creator}"),
                string::utf8(b"#{edition}"),
                string::utf8(b"https://github.com/yourusername/sui-collectibles"),
                string::utf8(b"https://suiscan.xyz/mainnet/object/{id}"),
            ],
            ctx
        );

        display::update_version(&mut display);
        transfer::public_transfer(display, ctx.sender());
    }

    // ========== View Functions ==========

    /// Get NFT name
    public fun name(nft: &SuiCollectible): String {
        nft.name
    }

    /// Get NFT description
    public fun description(nft: &SuiCollectible): String {
        nft.description
    }

    /// Get NFT image URL
    public fun url(nft: &SuiCollectible): String {
        nft.url
    }

    /// Get NFT rarity
    public fun rarity(nft: &SuiCollectible): u8 {
        nft.rarity
    }

    /// Get NFT level
    public fun level(nft: &SuiCollectible): u64 {
        nft.level
    }

    /// Get NFT creator
    public fun creator(nft: &SuiCollectible): address {
        nft.creator
    }

    /// Get NFT edition number
    public fun edition(nft: &SuiCollectible): u64 {
        nft.edition
    }

    /// Get NFT creation timestamp
    public fun created_at(nft: &SuiCollectible): u64 {
        nft.created_at
    }

    /// Get NFT last update timestamp
    public fun updated_at(nft: &SuiCollectible): u64 {
        nft.updated_at
    }

    /// Get total minted count
    public fun total_minted(stats: &CollectionStats): u64 {
        stats.total_minted
    }

    /// Get rarity name as string
    public fun rarity_to_string(rarity: u8): String {
        if (rarity == RARITY_COMMON) {
            string::utf8(b"Common")
        } else if (rarity == RARITY_RARE) {
            string::utf8(b"Rare")
        } else if (rarity == RARITY_EPIC) {
            string::utf8(b"Epic")
        } else {
            string::utf8(b"Legendary")
        }
    }

    // ========== Internal Helper Functions ==========

    /// Decrement rarity count in stats
    fun decrement_rarity_count(stats: &mut CollectionStats, rarity: u8) {
        if (rarity == RARITY_COMMON) {
            stats.common_count = stats.common_count - 1;
        } else if (rarity == RARITY_RARE) {
            stats.rare_count = stats.rare_count - 1;
        } else if (rarity == RARITY_EPIC) {
            stats.epic_count = stats.epic_count - 1;
        } else {
            stats.legendary_count = stats.legendary_count - 1;
        };
    }

    /// Increment rarity count in stats
    fun increment_rarity_count(stats: &mut CollectionStats, rarity: u8) {
        if (rarity == RARITY_COMMON) {
            stats.common_count = stats.common_count + 1;
        } else if (rarity == RARITY_RARE) {
            stats.rare_count = stats.rare_count + 1;
        } else if (rarity == RARITY_EPIC) {
            stats.epic_count = stats.epic_count + 1;
        } else {
            stats.legendary_count = stats.legendary_count + 1;
        };
    }

    // ========== Test-Only Functions ==========

    #[test_only]
    public fun init_for_testing(ctx: &mut TxContext) {
        init(MEU_NFT {}, ctx);
    }
}
