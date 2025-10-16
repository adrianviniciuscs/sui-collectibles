#[test_only]
module meu_nft_exemplo::meu_nft_tests {
    use meu_nft_exemplo::meu_nft::{Self, SuiCollectible, CollectionStats};
    use sui::test_scenario::{Self as ts, Scenario};
    use sui::clock::{Self, Clock};
    use std::string;

    // Test addresses
    const ADMIN: address = @0xAD;
    const USER1: address = @0x1;
    const USER2: address = @0x2;

    // Rarity constants
    const RARITY_COMMON: u8 = 0;
    const RARITY_RARE: u8 = 1;
    const RARITY_EPIC: u8 = 2;
    const RARITY_LEGENDARY: u8 = 3;

    // Error codes
    const EMaxRarityReached: u64 = 1;
    const EAttributeLimitExceeded: u64 = 2;
    const EInvalidRarity: u64 = 4;
    const EAttributeExists: u64 = 5;

    // ========== Helper Functions ==========

    fun setup_test(): Scenario {
        let mut scenario = ts::begin(ADMIN);
        {
            meu_nft::init_for_testing(ts::ctx(&mut scenario));
        };
        scenario
    }

    fun create_clock(scenario: &mut Scenario): Clock {
        clock::create_for_testing(ts::ctx(scenario))
    }

    // ========== Test Cases ==========

    #[test]
    fun test_mint_common_nft() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"Dragon #001",
                b"A common fire dragon",
                b"https://example.com/dragon.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            assert!(meu_nft::total_minted(&stats) == 1, 0);
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let nft = ts::take_from_sender<SuiCollectible>(&scenario);
            
            assert!(meu_nft::name(&nft) == string::utf8(b"Dragon #001"), 1);
            assert!(meu_nft::rarity(&nft) == RARITY_COMMON, 2);
            assert!(meu_nft::level(&nft) == 1, 3);
            assert!(meu_nft::creator(&nft) == USER1, 4);
            assert!(meu_nft::edition(&nft) == 1, 5);
            
            ts::return_to_sender(&scenario, nft);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_mint_multiple_nfts() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            // Mint 3 NFTs with different rarities
            meu_nft::mint(
                b"NFT #1",
                b"Common NFT",
                b"https://example.com/1.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            meu_nft::mint(
                b"NFT #2",
                b"Rare NFT",
                b"https://example.com/2.png",
                RARITY_RARE,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            meu_nft::mint(
                b"NFT #3",
                b"Epic NFT",
                b"https://example.com/3.png",
                RARITY_EPIC,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            assert!(meu_nft::total_minted(&stats) == 3, 0);
            ts::return_shared(stats);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_upgrade_rarity() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"Upgradeable NFT",
                b"Will be upgraded",
                b"https://example.com/nft.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            assert!(meu_nft::rarity(&nft) == RARITY_COMMON, 0);
            assert!(meu_nft::level(&nft) == 1, 1);
            
            meu_nft::upgrade_rarity(&mut nft, &clock, &mut stats);
            
            assert!(meu_nft::rarity(&nft) == RARITY_RARE, 2);
            assert!(meu_nft::level(&nft) == 2, 3);
            
            ts::return_to_sender(&scenario, nft);
            ts::return_shared(stats);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_upgrade_to_legendary() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"Epic NFT",
                b"Will become legendary",
                b"https://example.com/nft.png",
                RARITY_EPIC,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::upgrade_rarity(&mut nft, &clock, &mut stats);
            
            assert!(meu_nft::rarity(&nft) == RARITY_LEGENDARY, 0);
            assert!(meu_nft::level(&nft) == 2, 1);
            
            ts::return_to_sender(&scenario, nft);
            ts::return_shared(stats);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    #[expected_failure(abort_code = EMaxRarityReached)]
    fun test_upgrade_legendary_fails() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"Legendary NFT",
                b"Already max rarity",
                b"https://example.com/nft.png",
                RARITY_LEGENDARY,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            // This should fail
            meu_nft::upgrade_rarity(&mut nft, &clock, &mut stats);
            
            ts::return_to_sender(&scenario, nft);
            ts::return_shared(stats);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_add_attributes() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"Dragon NFT",
                b"Fire dragon with attributes",
                b"https://example.com/dragon.png",
                RARITY_RARE,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            
            meu_nft::add_attribute(&mut nft, b"element", b"fire", &clock);
            meu_nft::add_attribute(&mut nft, b"power", b"100", &clock);
            meu_nft::add_attribute(&mut nft, b"speed", b"75", &clock);
            
            ts::return_to_sender(&scenario, nft);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    #[expected_failure(abort_code = EAttributeExists)]
    fun test_duplicate_attribute_fails() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"NFT",
                b"Test NFT",
                b"https://example.com/nft.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            
            meu_nft::add_attribute(&mut nft, b"element", b"fire", &clock);
            // This should fail - duplicate key
            meu_nft::add_attribute(&mut nft, b"element", b"water", &clock);
            
            ts::return_to_sender(&scenario, nft);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_update_description() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"NFT",
                b"Original description",
                b"https://example.com/nft.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            
            meu_nft::update_description(&mut nft, b"Updated description", &clock);
            
            assert!(meu_nft::description(&nft) == string::utf8(b"Updated description"), 0);
            
            ts::return_to_sender(&scenario, nft);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_update_url() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"NFT",
                b"Test NFT",
                b"https://example.com/old.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut nft = ts::take_from_sender<SuiCollectible>(&scenario);
            
            meu_nft::update_url(&mut nft, b"https://example.com/new.png", &clock);
            
            assert!(meu_nft::url(&nft) == string::utf8(b"https://example.com/new.png"), 0);
            
            ts::return_to_sender(&scenario, nft);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_burn_nft() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::mint(
                b"NFT to Burn",
                b"This will be burned",
                b"https://example.com/nft.png",
                RARITY_COMMON,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            assert!(meu_nft::total_minted(&stats) == 1, 0);
            ts::return_shared(stats);
        };
        
        ts::next_tx(&mut scenario, USER1);
        {
            let nft = ts::take_from_sender<SuiCollectible>(&scenario);
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            meu_nft::burn(nft, &mut stats);
            
            ts::return_shared(stats);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }

    #[test]
    fun test_rarity_to_string() {
        assert!(meu_nft::rarity_to_string(RARITY_COMMON) == string::utf8(b"Common"), 0);
        assert!(meu_nft::rarity_to_string(RARITY_RARE) == string::utf8(b"Rare"), 1);
        assert!(meu_nft::rarity_to_string(RARITY_EPIC) == string::utf8(b"Epic"), 2);
        assert!(meu_nft::rarity_to_string(RARITY_LEGENDARY) == string::utf8(b"Legendary"), 3);
    }

    #[test]
    #[expected_failure(abort_code = EInvalidRarity)]
    fun test_mint_invalid_rarity_fails() {
        let mut scenario = setup_test();
        let clock = create_clock(&mut scenario);
        
        ts::next_tx(&mut scenario, USER1);
        {
            let mut stats = ts::take_shared<CollectionStats>(&scenario);
            
            // This should fail - rarity 4 is invalid
            meu_nft::mint(
                b"Invalid NFT",
                b"Invalid rarity level",
                b"https://example.com/nft.png",
                4,
                &clock,
                &mut stats,
                ts::ctx(&mut scenario)
            );
            
            ts::return_shared(stats);
        };
        
        clock::destroy_for_testing(clock);
        ts::end(scenario);
    }
}
