# 🎨 SuiCollectibles - Advanced NFT Collection System

[![Sui Move](https://img.shields.io/badge/Sui-Move-blue)](https://sui.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Move Version](https://img.shields.io/badge/Move-2024.beta-green)](https://docs.sui.io)

Uma plataforma sofisticada de colecionáveis NFT construída na blockchain Sui, apresentando um sistema de raridade dinâmico, mecânicas de evolução, metadados extensíveis e rastreamento estatístico completo da coleção.

## 🌟 Características Principais

### 🎯 Sistema de Raridade Dinâmico
- **4 Níveis de Raridade**: Common, Rare, Epic, Legendary
- **Mecânica de Upgrade**: NFTs podem evoluir para raridades superiores
- **Sistema de Níveis**: Cada upgrade aumenta o nível do NFT
- **Rastreamento de Estatísticas**: Contadores automáticos por raridade

### 🔧 Funcionalidades Avançadas
- ✅ **Metadados Extensíveis**: Adicione até 50 atributos customizados por NFT
- ✅ **Timestamps Automáticos**: Rastreamento de criação e última atualização
- ✅ **Sistema de Edições**: Cada NFT recebe um número de edição único
- ✅ **Eventos On-Chain**: Emissão de eventos para mint, upgrade, burn e atributos
- ✅ **Funções de Visualização**: APIs públicas para consulta de dados
- ✅ **Integração Display**: Suporte completo ao Sui Display Standard
- ✅ **Queima de NFTs**: Possibilidade de destruir NFTs permanentemente

### 🛡️ Segurança e Robustez
- Validações rigorosas de entrada
- Códigos de erro descritivos
- Limites de atributos para prevenir spam
- Proteção contra upgrades inválidos
- Testes unitários abrangentes

## 📋 Estrutura do Projeto

```
sui-collectibles/
├── sources/
│   └── meu_nft_exemplo.move    # Módulo principal com toda a lógica
├── tests/
│   └── meu_nft_exemplo_tests.move   # Suite completa de testes
├── Move.toml                    # Configuração do projeto
└── README.md                    # Este arquivo
```

## 🚀 Instalação e Configuração

### Pré-requisitos

```bash
# Instalar Sui CLI (se ainda não tiver)
cargo install --locked --git https://github.com/MystenLabs/sui.git --branch devnet sui
```

### Clone e Build

```bash
# Clone o repositório
git clone <your-repo-url>
cd sui-collectibles

# Build do projeto
sui move build

# Rodar testes
sui move test

# Rodar testes com verbosidade
sui move test --verbose
```

## 💡 Guia de Uso

### 1. Deploy do Contrato

```bash
# Publicar na devnet
sui client publish --gas-budget 100000000

# Salvar o Package ID do output
export PACKAGE_ID=<seu-package-id>
```

### 2. Criar Display (Executar uma vez)

```bash
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function create_display \
  --args $PUBLISHER_ID \
  --gas-budget 10000000
```

### 3. Mintar um NFT

```bash
# Mint de um NFT Common
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function mint \
  --args \
    "Dragon #001" \
    "A powerful fire-breathing dragon" \
    "https://ipfs.io/ipfs/YOUR_IMAGE_HASH" \
    0 \
    $CLOCK_ID \
    $STATS_ID \
  --gas-budget 10000000

# Raridades disponíveis:
# 0 = Common
# 1 = Rare
# 2 = Epic
# 3 = Legendary
```

### 4. Fazer Upgrade de Raridade

```bash
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function upgrade_rarity \
  --args $NFT_ID $CLOCK_ID $STATS_ID \
  --gas-budget 10000000
```

### 5. Adicionar Atributos Customizados

```bash
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function add_attribute \
  --args \
    $NFT_ID \
    "element" \
    "fire" \
    $CLOCK_ID \
  --gas-budget 10000000
```

### 6. Atualizar Descrição

```bash
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function update_description \
  --args \
    $NFT_ID \
    "Updated description of this amazing NFT" \
    $CLOCK_ID \
  --gas-budget 10000000
```

### 7. Queimar NFT

```bash
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function burn \
  --args $NFT_ID $STATS_ID \
  --gas-budget 10000000
```

## 📊 Estrutura de Dados

### SuiCollectible

```move
public struct SuiCollectible has key, store {
    id: UID,
    name: String,              // Nome do NFT
    description: String,       // Descrição detalhada
    url: String,               // URL da imagem (IPFS ou HTTPS)
    rarity: u8,                // 0-3 (Common, Rare, Epic, Legendary)
    created_at: u64,           // Timestamp de criação
    updated_at: u64,           // Timestamp da última atualização
    creator: address,          // Endereço do criador
    level: u64,                // Nível atual (aumenta com upgrades)
    attributes: VecMap<String, String>, // Atributos customizados
    edition: u64,              // Número de edição único
}
```

### CollectionStats

```move
public struct CollectionStats has key {
    id: UID,
    total_minted: u64,       // Total de NFTs criados
    common_count: u64,       // Quantidade de Commons
    rare_count: u64,         // Quantidade de Rares
    epic_count: u64,         // Quantidade de Epics
    legendary_count: u64,    // Quantidade de Legendaries
}
```

## 🧪 Testes

O projeto inclui uma suite completa de testes unitários:

- ✅ Mint de NFTs com diferentes raridades
- ✅ Upgrade de raridade (Common → Rare → Epic → Legendary)
- ✅ Falha ao tentar upgrade de Legendary
- ✅ Adição de atributos customizados
- ✅ Falha ao adicionar atributo duplicado
- ✅ Atualização de descrição e URL
- ✅ Queima de NFTs
- ✅ Conversão de raridade para string
- ✅ Validação de raridades inválidas

```bash
# Rodar todos os testes
sui move test

# Rodar teste específico
sui move test test_mint_common_nft

# Ver output detalhado
sui move test --verbose
```

## 📚 API de Funções Públicas

### Entry Functions (Chamáveis via CLI/Frontend)

| Função | Descrição |
|--------|-----------|
| `mint` | Cria um novo NFT com raridade especificada |
| `upgrade_rarity` | Aumenta a raridade do NFT em 1 nível |
| `add_attribute` | Adiciona um atributo key-value customizado |
| `update_description` | Atualiza a descrição do NFT |
| `update_url` | Atualiza a URL da imagem |
| `burn` | Destrói permanentemente um NFT |
| `create_display` | Configura o Sui Display Standard |

### View Functions (Somente Leitura)

| Função | Retorno | Descrição |
|--------|---------|-----------|
| `name` | `String` | Retorna o nome do NFT |
| `description` | `String` | Retorna a descrição |
| `url` | `String` | Retorna a URL da imagem |
| `rarity` | `u8` | Retorna o nível de raridade |
| `level` | `u64` | Retorna o nível atual |
| `creator` | `address` | Retorna o criador original |
| `edition` | `u64` | Retorna o número de edição |
| `created_at` | `u64` | Retorna timestamp de criação |
| `updated_at` | `u64` | Retorna timestamp de atualização |
| `rarity_to_string` | `String` | Converte número de raridade em string |

## 🎯 Casos de Uso

### Gaming NFTs
Perfeito para jogos que necessitam de:
- Itens colecionáveis com raridades
- Sistema de progressão/evolução
- Atributos de personagens ou equipamentos

### Arte Digital
Ideal para artistas que querem:
- Edições numeradas
- Raridades variadas
- Metadados ricos e extensíveis

### Coleções Temáticas
Ótimo para:
- Séries de trading cards
- Coleções de personagens
- Memorabilia digital

## 🔐 Códigos de Erro

| Código | Nome | Descrição |
|--------|------|-----------|
| 1 | `EMaxRarityReached` | Tentativa de upgrade de NFT Legendary |
| 2 | `EAttributeLimitExceeded` | Mais de 50 atributos |
| 3 | `ENotAuthorized` | Não autorizado para esta ação |
| 4 | `EInvalidRarity` | Raridade inválida (deve ser 0-3) |
| 5 | `EAttributeExists` | Atributo já existe |

## 🌐 Eventos On-Chain

O contrato emite os seguintes eventos:

```move
// Quando um NFT é mintado
public struct NFTMinted has copy, drop {
    nft_id: ID,
    name: String,
    rarity: u8,
    creator: address,
    edition: u64,
}

// Quando um NFT sofre upgrade
public struct NFTUpgraded has copy, drop {
    nft_id: ID,
    old_rarity: u8,
    new_rarity: u8,
    new_level: u64,
}

// Quando um atributo é adicionado
public struct AttributeAdded has copy, drop {
    nft_id: ID,
    key: String,
    value: String,
}

// Quando um NFT é queimado
public struct NFTBurned has copy, drop {
    nft_id: ID,
    name: String,
    rarity: u8,
}
```

## 🎨 Integração com Frontend

### Exemplo TypeScript/JavaScript

```typescript
import { TransactionBlock } from '@mysten/sui.js/transactions';

// Mint NFT
const tx = new TransactionBlock();
tx.moveCall({
  target: `${PACKAGE_ID}::meu_nft::mint`,
  arguments: [
    tx.pure("Dragon #001"),
    tx.pure("A legendary dragon"),
    tx.pure("https://ipfs.io/ipfs/..."),
    tx.pure(0), // COMMON
    tx.object(CLOCK_ID),
    tx.object(STATS_ID),
  ],
});

// Executar transação
await client.signAndExecuteTransactionBlock({
  signer: keypair,
  transactionBlock: tx,
});
```

## 📈 Melhorias Futuras

- [ ] Sistema de fusão de NFTs
- [ ] Marketplace integrado
- [ ] Staking de NFTs
- [ ] Rewards por raridade
- [ ] Breeding system
- [ ] Raridade dinâmica baseada em tempo
- [ ] Integração com oráculos
- [ ] Multi-chain bridge

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## 🙏 Agradecimentos

- Sui Foundation pelo framework incrível
- Move Language pela segurança e expressividade
- Comunidade Sui Brasil pelo suporte

## 📞 Contato

- GitHub: [@yourusername]
- Twitter: [@yourhandle]
- Discord: SuiCollectibles#0000

---

**Desenvolvido com ❤️ para o Bootcamp Sui**

⭐ Se este projeto foi útil, considere dar uma estrela!
