# 🚀 Guia de Deployment - SuiCollectibles

Este guia detalha o processo completo de deploy do projeto SuiCollectibles na blockchain Sui.

## 📋 Pré-requisitos

### 1. Instalar Sui CLI

```bash
# Instalar via cargo
cargo install --locked --git https://github.com/MystenLabs/sui.git --branch devnet sui

# Verificar instalação
sui --version
```

### 2. Configurar Wallet

```bash
# Criar nova wallet (guarde sua frase de recuperação!)
sui client new-address ed25519

# Ou importar wallet existente
sui client import <PRIVATE_KEY> ed25519

# Verificar endereço ativo
sui client active-address
```

### 3. Obter SUI Tokens

#### Para Devnet (Desenvolvimento):
```bash
# Requisitar tokens de teste
curl --location --request POST 'https://faucet.devnet.sui.io/gas' \
--header 'Content-Type: application/json' \
--data-raw '{
    "FixedAmountRequest": {
        "recipient": "SEU_ENDEREÇO_AQUI"
    }
}'

# Ou usar o comando direto
sui client faucet
```

#### Para Testnet:
```bash
# Requisitar via faucet da testnet
curl --location --request POST 'https://faucet.testnet.sui.io/gas' \
--header 'Content-Type: application/json' \
--data-raw '{
    "FixedAmountRequest": {
        "recipient": "SEU_ENDEREÇO_AQUI"
    }
}'
```

#### Para Mainnet:
- Compre SUI em uma exchange (Binance, OKX, etc.)
- Transfira para sua wallet Sui

### 4. Configurar Network

```bash
# Ver networks disponíveis
sui client envs

# Mudar para devnet
sui client switch --env devnet

# Mudar para testnet
sui client switch --env testnet

# Mudar para mainnet
sui client switch --env mainnet

# Adicionar network customizada
sui client new-env --alias custom --rpc https://fullnode.YOUR_RPC.sui.io:443
```

## 🔨 Processo de Deploy

### Passo 1: Preparar o Projeto

```bash
# Clone o repositório
git clone <seu-repositorio>
cd sui-collectibles

# Verificar estrutura
ls -la

# Build do projeto (teste se compila)
sui move build
```

### Passo 2: Rodar Testes

```bash
# Rodar todos os testes
sui move test

# Com verbosidade
sui move test --verbose

# Teste específico
sui move test test_mint_common_nft

# Com coverage
sui move test --coverage
```

### Passo 3: Deploy na Devnet

```bash
# Certifique-se de estar na devnet
sui client switch --env devnet

# Verificar saldo
sui client gas

# Publicar o pacote
sui client publish --gas-budget 100000000

# IMPORTANTE: Salve o output!
# Você precisará de:
# - Package ID
# - Publisher ID
# - Collection Stats Object ID
```

### Passo 4: Salvar IDs Importantes

Após o deploy, salve estas informações em um arquivo `.env` ou similar:

```bash
# Criar arquivo de configuração
cat > .env << EOF
# Network
NETWORK=devnet
PACKAGE_ID=0x...

# Objects
PUBLISHER_ID=0x...
STATS_ID=0x...

# Clock (objeto compartilhado do sistema)
CLOCK_ID=0x6

# Sua wallet
WALLET_ADDRESS=0x...
EOF
```

### Passo 5: Configurar Display

```bash
# Carregar variáveis
source .env

# Criar Display object
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function create_display \
  --args $PUBLISHER_ID \
  --gas-budget 10000000

# Salvar o Display Object ID do output
```

### Passo 6: Testar Mint

```bash
# Mint de um NFT de teste
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function mint \
  --args \
    '"Test Dragon #1"' \
    '"This is a test dragon NFT"' \
    '"https://example.com/dragon.png"' \
    0 \
    $CLOCK_ID \
    $STATS_ID \
  --gas-budget 10000000

# Verificar seus objetos
sui client objects

# Ver detalhes do NFT
sui client object <NFT_OBJECT_ID>
```

## 📦 Deploy na Testnet

```bash
# Mudar para testnet
sui client switch --env testnet

# Requisitar tokens
sui client faucet

# Publicar
sui client publish --gas-budget 100000000

# Repetir passos 4-6 com os novos IDs
```

## 🌐 Deploy na Mainnet

⚠️ **ATENÇÃO**: Deploy na mainnet custa SUI real e é IRREVERSÍVEL!

### Checklist Pré-Mainnet

- [ ] ✅ Todos os testes passando (12+ casos)
- [ ] ✅ Código revisado e sem bugs conhecidos
- [ ] ✅ Documentação completa (README, DEPLOYMENT, código)
- [ ] ✅ Testado extensivamente na testnet (mínimo 10 transações)
- [ ] ✅ Auditoria de segurança básica concluída
- [ ] ✅ SUI suficiente para gas fees (~0.5-1 SUI)
- [ ] ✅ Backup da frase de recuperação em local seguro
- [ ] ✅ Frontend testado e funcionando
- [ ] ✅ Plano de suporte pós-lançamento
- [ ] ✅ Documentação de APIs públicas
- [ ] ✅ Screenshots/vídeos de demonstração
- [ ] ✅ Repositório GitHub público e organizado

### Passo 1: Auditoria Final de Segurança

```bash
# Verificar o código fonte final
cat sources/meu_nft_exemplo.move | less

# Rodar todos os testes uma última vez
sui move test --verbose

# Verificar cobertura de código
sui move test --coverage

# Build final
sui move build

# Verificar não há warnings
sui move build 2>&1 | grep -i warning
```

### Passo 2: Preparar Wallet Mainnet

```bash
# Mudar para mainnet
sui client switch --env mainnet

# Verificar endereço ativo
sui client active-address

# IMPORTANTE: Anote este endereço - você precisará dele!
echo "Meu endereço mainnet:" $(sui client active-address) >> deploy-info.txt

# Verificar saldo
sui client gas

# Se precisar comprar SUI:
# 1. Compre em exchange (Binance, OKX, Gate.io, etc.)
# 2. Retire para endereço mostrado acima
# 3. Aguarde confirmação (geralmente 1-5 minutos)
```

### Passo 3: Deploy na Mainnet

```bash
# ÚLTIMO TESTE
sui move test

# Verificar network (deve mostrar mainnet)
sui client envs

# Deploy com gas adequado
sui client publish --gas-budget 100000000 --skip-dependency-verification

# IMPORTANTE: Copie TODO o output para um arquivo!
# Salve especialmente:
# - Package ID
# - Publisher ID  
# - Collection Stats Object ID
# - Transaction Digest
```

### Passo 4: Documentar Deploy

Salve imediatamente em `deploy-info.txt`:

```bash
cat >> deploy-info.txt << EOF

=== MAINNET DEPLOYMENT ===
Date: $(date)
Network: mainnet
Transaction Digest: 0xYOUR_TX_DIGEST
Package ID: 0xYOUR_PACKAGE_ID
Publisher ID: 0xYOUR_PUBLISHER_ID
Collection Stats ID: 0xYOUR_STATS_ID
Deployer Address: $(sui client active-address)
EOF
```

### Passo 5: Configurar Display na Mainnet

```bash
# Atualizar variáveis
source deploy-info.txt  # ou copiar manualmente

PACKAGE_ID="0xYOUR_PACKAGE_ID"
PUBLISHER_ID="0xYOUR_PUBLISHER_ID"

# Criar Display
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function create_display \
  --args $PUBLISHER_ID \
  --gas-budget 10000000

# Salvar Display Object ID
echo "Display Object ID: 0x..." >> deploy-info.txt
```

### Passo 6: Verificação Pós-Deploy

```bash
# 1. Verificar no Explorer
echo "Explorer: https://suiscan.xyz/mainnet/object/$PACKAGE_ID"

# 2. Verificar código do contrato
sui client object $PACKAGE_ID --json

# 3. Verificar stats object
sui client object $STATS_ID

# 4. Mint NFT de teste
sui client call \
  --package $PACKAGE_ID \
  --module meu_nft \
  --function mint \
  --args \
    "Genesis #1" \
    "First NFT on SuiCollectibles Mainnet!" \
    "https://your-image-url.com/genesis.png" \
    3 \
    0x6 \
    $STATS_ID \
  --gas-budget 10000000
```

### Passo 7: Deploy do Frontend

#### Opção A: Vercel (Recomendado)

```bash
cd frontend

# Criar .env.production
cat > .env.production << EOF
VITE_NETWORK=mainnet
VITE_PACKAGE_ID=0xYOUR_PACKAGE_ID
VITE_STATS_ID=0xYOUR_STATS_ID
VITE_CLOCK_ID=0x6
EOF

# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Configurar variáveis de ambiente no dashboard
# Settings -> Environment Variables
```

#### Opção B: Netlify

```bash
cd frontend

# Build
npm run build

# Instalar Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist

# Configurar env vars no dashboard
```

#### Opção C: IPFS (Descentralizado)

```bash
cd frontend

# Build
npm run build

# Upload para IPFS (usando Pinata, web3.storage, etc.)
# Opção 1: Pinata CLI
npx pinata-upload-cli dist/

# Opção 2: web3.storage
npm i -g @web3-storage/w3cli
w3 up dist/

# Resultado: ipfs://QmYourHash ou https://yourCID.ipfs.dweb.link
```

## 🔄 Upgrade do Contrato

⚠️ Na Sui, contratos são imutáveis por padrão. Para fazer upgrade:

### Opção 1: Novo Deploy (Recomendado para mudanças grandes)

```bash
# Fazer novo deploy
sui client publish --gas-budget 100000000

# Atualizar frontend com novo PACKAGE_ID
# Migrar dados se necessário
```

### Opção 2: Wrapper/Proxy Pattern

```move
// Criar módulo wrapper que pode ser atualizado
module meu_nft_exemplo::registry {
    public struct Registry has key {
        id: UID,
        current_version: address,
    }
    
    public entry fun update_version(
        registry: &mut Registry,
        new_version: address,
        _: &AdminCap
    ) {
        registry.current_version = new_version;
    }
}
```

## 📊 Verificação Pós-Deploy

### 1. Explorer
Verifique seu contrato no explorador:

- **Devnet**: https://suiscan.xyz/devnet/object/YOUR_PACKAGE_ID
- **Testnet**: https://suiscan.xyz/testnet/object/YOUR_PACKAGE_ID
- **Mainnet**: https://suiscan.xyz/mainnet/object/YOUR_PACKAGE_ID

### 2. Comandos CLI

```bash
# Ver informações do pacote
sui client object $PACKAGE_ID

# Ver estatísticas da coleção
sui client object $STATS_ID

# Listar seus objetos
sui client objects

# Ver gas usado
sui client gas
```

### 3. Teste Funcional Completo

```bash
# 1. Mint
sui client call --package $PACKAGE_ID --module meu_nft --function mint ...

# 2. Upgrade
sui client call --package $PACKAGE_ID --module meu_nft --function upgrade_rarity ...

# 3. Add Attribute
sui client call --package $PACKAGE_ID --module meu_nft --function add_attribute ...

# 4. Transfer
sui client transfer --object-id $NFT_ID --to $RECIPIENT_ADDRESS --gas-budget 5000000
```

## 🎯 Publicação no Move Registry

O Move Registry é o repositório oficial de pacotes Sui Move. Publicar seu projeto lá aumenta a visibilidade e credibilidade.

### Pré-requisitos

- ✅ Contrato deployado na mainnet
- ✅ Código-fonte público no GitHub
- ✅ Documentação completa (README, exemplos, API docs)
- ✅ Testes passando
- ✅ Licença open source (MIT recomendada)

### Passo 1: Preparar Repositório GitHub

```bash
# 1. Criar repositório público no GitHub
# Vá para: https://github.com/new

# 2. Inicializar git no projeto (se ainda não fez)
cd /caminho/para/sui-collectibles
git init
git add .
git commit -m "Initial commit: SuiCollectibles v1.0.0"

# 3. Adicionar remote e push
git remote add origin https://github.com/SEU_USUARIO/sui-collectibles.git
git branch -M main
git push -u origin main

# 4. Criar release tag
git tag -a v1.0.0 -m "Release v1.0.0 - Mainnet Launch"
git push origin v1.0.0
```

### Passo 2: Criar Move.lock

```bash
# Gerar Move.lock (importante para reprodutibilidade)
sui move build

# Verificar que Move.lock foi criado
ls -la Move.lock

# Adicionar ao git
git add Move.lock
git commit -m "Add Move.lock for package verification"
git push
```

### Passo 3: Preparar Metadados do Pacote

Criar arquivo `package-metadata.json` na raiz:

```bash
cat > package-metadata.json << 'EOF'
{
  "name": "SuiCollectibles",
  "description": "Advanced NFT Collection System with dynamic rarity, evolution mechanics, and extensible metadata built on Sui blockchain",
  "version": "1.0.0",
  "license": "MIT",
  "authors": ["Seu Nome <seu.email@example.com>"],
  "homepage": "https://github.com/SEU_USUARIO/sui-collectibles",
  "repository": "https://github.com/SEU_USUARIO/sui-collectibles",
  "documentation": "https://github.com/SEU_USUARIO/sui-collectibles#readme",
  "keywords": [
    "nft",
    "collectibles",
    "sui",
    "move",
    "blockchain",
    "digital-assets",
    "rarity",
    "evolution",
    "gaming"
  ],
  "categories": [
    "NFT",
    "Gaming",
    "Collectibles",
    "Digital Assets"
  ],
  "mainnet": {
    "package_id": "0xYOUR_MAINNET_PACKAGE_ID",
    "published_at": "2025-10-16T00:00:00Z",
    "transaction_digest": "0xYOUR_TX_DIGEST",
    "explorer_url": "https://suiscan.xyz/mainnet/object/0xYOUR_PACKAGE_ID"
  },
  "testnet": {
    "package_id": "0xYOUR_TESTNET_PACKAGE_ID",
    "published_at": "2025-10-15T00:00:00Z"
  },
  "features": [
    "Dynamic rarity system (Common, Rare, Epic, Legendary)",
    "NFT evolution and upgrade mechanics",
    "Custom attributes (up to 50 per NFT)",
    "Collection statistics tracking",
    "Event emission for all major actions",
    "Display standard integration",
    "Timestamp tracking for creation and updates"
  ],
  "examples": [
    {
      "name": "Mint NFT",
      "description": "Create a new NFT with specified rarity",
      "code": "sui client call --package $PACKAGE_ID --module meu_nft --function mint --args 'Dragon #1' 'A legendary dragon' 'https://example.com/dragon.png' 3 $CLOCK_ID $STATS_ID"
    },
    {
      "name": "Upgrade Rarity",
      "description": "Evolve NFT to next rarity level",
      "code": "sui client call --package $PACKAGE_ID --module meu_nft --function upgrade_rarity --args $NFT_ID $CLOCK_ID $STATS_ID"
    },
    {
      "name": "Add Attribute",
      "description": "Add custom attribute to NFT",
      "code": "sui client call --package $PACKAGE_ID --module meu_nft --function add_attribute --args $NFT_ID 'element' 'fire' $CLOCK_ID"
    }
  ],
  "dependencies": {
    "Sui": {
      "git": "https://github.com/MystenLabs/sui.git",
      "subdir": "crates/sui-framework/packages/sui-framework",
      "rev": "framework/mainnet"
    }
  }
}
EOF

git add package-metadata.json
git commit -m "Add package metadata for Move Registry"
git push
```

### Passo 4: Submeter ao Move Registry

#### Método 1: Via Pull Request (Recomendado)

```bash
# 1. Fork o repositório do Move Registry
# Vá para: https://github.com/MystenLabs/sui-move-registry
# Clique em "Fork"

# 2. Clone seu fork
git clone https://github.com/SEU_USUARIO/sui-move-registry.git
cd sui-move-registry

# 3. Criar branch para seu pacote
git checkout -b add-suicollectibles

# 4. Criar diretório para seu pacote
mkdir -p packages/suicollectibles
cd packages/suicollectibles

# 5. Copiar arquivos necessários
cp /caminho/para/seu-projeto/Move.toml .
cp /caminho/para/seu-projeto/Move.lock .
cp /caminho/para/seu-projeto/package-metadata.json .

# 6. Criar README.md específico para o registry
cat > README.md << 'EOF'
# SuiCollectibles

Advanced NFT Collection System for Sui blockchain.

## Package Info

- **Package ID (Mainnet)**: `0xYOUR_PACKAGE_ID`
- **Version**: 1.0.0
- **License**: MIT

## Features

- 🎯 4 Rarity Levels
- ⚡ NFT Evolution System
- ✨ Custom Attributes
- 📊 Collection Statistics
- 🔔 Event Emission
- 🖼️ Display Integration

## Quick Start

\`\`\`bash
# Mint NFT
sui client call --package 0xYOUR_PACKAGE_ID --module meu_nft --function mint ...

# Upgrade Rarity
sui client call --package 0xYOUR_PACKAGE_ID --module meu_nft --function upgrade_rarity ...
\`\`\`

## Documentation

Full documentation: https://github.com/SEU_USUARIO/sui-collectibles

## Links

- Repository: https://github.com/SEU_USUARIO/sui-collectibles
- Explorer: https://suiscan.xyz/mainnet/object/0xYOUR_PACKAGE_ID
- Frontend: https://your-frontend-url.vercel.app
EOF

# 7. Commit e push
git add .
git commit -m "Add SuiCollectibles package"
git push origin add-suicollectibles

# 8. Criar Pull Request
# Vá para: https://github.com/SEU_USUARIO/sui-move-registry
# Clique em "Compare & pull request"
# Preencha os detalhes:
```

**Template do Pull Request:**

```markdown
# Add SuiCollectibles Package

## Package Information

- **Name**: SuiCollectibles
- **Version**: 1.0.0
- **License**: MIT
- **Mainnet Package ID**: 0xYOUR_PACKAGE_ID
- **Category**: NFT, Gaming, Collectibles

## Description

SuiCollectibles is an advanced NFT collection platform featuring:
- Dynamic rarity system with 4 levels
- NFT evolution mechanics
- Extensible metadata with custom attributes
- Real-time collection statistics
- Complete event emission for tracking

## Links

- **Repository**: https://github.com/SEU_USUARIO/sui-collectibles
- **Documentation**: https://github.com/SEU_USUARIO/sui-collectibles#readme
- **Explorer**: https://suiscan.xyz/mainnet/object/0xYOUR_PACKAGE_ID
- **Frontend**: https://your-app.vercel.app

## Checklist

- [x] Package deployed on mainnet
- [x] Open source repository
- [x] Complete documentation
- [x] Tests included
- [x] MIT License
- [x] Move.lock included
- [x] Package metadata complete

## Testing

Tested extensively on testnet with 20+ transactions.
All 12 unit tests passing.

## Additional Notes

This package was developed for the Sui Bootcamp 2025 and represents
best practices in Move development on Sui.
```

#### Método 2: Via Sui CLI (Se disponível)

```bash
# Verificar se comando existe
sui move publish-registry --help

# Se disponível, usar:
sui move publish-registry \
  --package-path . \
  --registry https://registry.sui.io \
  --network mainnet

# Seguir prompts interativos
```

### Passo 5: Promover seu Pacote

Após aprovação do PR, promova seu pacote:

#### 1. Atualizar README Principal

```markdown
## 📦 Published Packages

### Mainnet
- **Package ID**: `0xYOUR_PACKAGE_ID`
- **Move Registry**: [View Package](https://registry.sui.io/packages/suicollectibles)
- **Explorer**: [View on Suiscan](https://suiscan.xyz/mainnet/object/0xYOUR_PACKAGE_ID)

### Installation

\`\`\`toml
[dependencies]
SuiCollectibles = { git = "https://github.com/SEU_USUARIO/sui-collectibles.git", rev = "v1.0.0" }
\`\`\`
```

#### 2. Criar Badge para GitHub

Adicionar ao README.md:

```markdown
[![Move Registry](https://img.shields.io/badge/Move%20Registry-Published-blue)](https://registry.sui.io/packages/suicollectibles)
[![Mainnet](https://img.shields.io/badge/Mainnet-Live-green)](https://suiscan.xyz/mainnet/object/0xYOUR_PACKAGE_ID)
```

#### 3. Compartilhar nas Redes Sociais

**Twitter/X:**
```
🚀 SuiCollectibles is now live on @SuiNetwork mainnet!

🎯 Advanced NFT platform with:
✨ Dynamic rarity system
⚡ Evolution mechanics  
📊 Real-time stats
🔓 Open source

📦 Move Registry: [link]
🔗 Try it: [frontend-url]

#Sui #MoveLang #NFT #Web3
```

**Discord (Sui community):**
```
Hey everyone! 👋

I'm excited to share SuiCollectibles - an advanced NFT collection 
platform I built for the Sui Bootcamp!

Features:
🎯 4 Rarity Levels (Common → Legendary)
⚡ NFT Evolution System
✨ Custom Attributes
📊 Collection Stats
🖼️ Display Integration

📦 Published on Move Registry
🔗 Live on Mainnet: 0xYOUR_PACKAGE_ID
💻 Frontend: [URL]
📚 GitHub: [URL]

Would love your feedback!
```

#### 4. Submeter ao Bootcamp

Preparar apresentação final:

```markdown
# SuiCollectibles - Projeto Final Bootcamp Sui

## 📋 Informações do Projeto

- **Nome**: SuiCollectibles
- **Categoria**: NFT Platform
- **Estudante**: [Seu Nome]
- **Data**: Outubro 2025

## 🎯 Resumo

Sistema avançado de colecionáveis NFT com raridade dinâmica,
mecânicas de evolução e metadados extensíveis.

## 🚀 Deployment

- **Mainnet Package**: 0xYOUR_PACKAGE_ID
- **Explorer**: [Link]
- **Frontend**: [Link]  
- **Move Registry**: [Link]
- **GitHub**: [Link]

## ✨ Funcionalidades Implementadas

1. ✅ Sistema de Raridade (4 níveis)
2. ✅ Evolução de NFTs
3. ✅ Atributos Customizados (até 50)
4. ✅ Estatísticas da Coleção
5. ✅ Emissão de Eventos
6. ✅ Display Standard
7. ✅ Timestamps Automáticos
8. ✅ Queima de NFTs
9. ✅ 12+ Testes Unitários
10. ✅ Frontend Completo
11. ✅ Documentação Extensiva

## 📊 Métricas

- **Linhas de Código**: 400+ (Move)
- **Testes**: 12 casos de teste (100% passing)
- **Funções Públicas**: 15+
- **Eventos**: 4 tipos
- **Documentação**: README, DEPLOYMENT, inline docs

## 🎥 Demo

[Link para vídeo demo]

## 📸 Screenshots

[Incluir screenshots do frontend]

## 🔗 Links Importantes

- Repository: [GitHub URL]
- Live App: [Frontend URL]
- Explorer: [Suiscan URL]
- Move Registry: [Registry URL]
- Documentation: [Docs URL]

## 💡 Aprendizados

Durante este projeto, aprendi sobre:
- Arquitetura de contratos inteligentes em Move
- Sistema de objetos da Sui
- Integração wallet com dApp Kit
- Deploy e verificação on-chain
- Best practices de documentação

## 🙏 Agradecimentos

Agradecimentos especiais à equipe da Sui Foundation e aos
mentores do bootcamp pelo suporte excepcional!
```

## 📝 Checklist Final para o Bootcamp

- [ ] ✅ Código limpo e bem documentado
- [ ] ✅ Todos os testes passando (12+ casos de teste)
- [ ] ✅ README.md completo com exemplos
- [ ] ✅ Deploy funcional na testnet
- [ ] ✅ Display configurado corretamente
- [ ] ✅ Pelo menos 3 NFTs mintados de teste
- [ ] ✅ Demonstração de upgrade de raridade
- [ ] ✅ Demonstração de atributos customizados
- [ ] ✅ Screenshots/vídeo de demonstração
- [ ] ✅ Código publicado no GitHub
- [ ] ✅ Link do explorador funcionando

## 🆘 Troubleshooting

### Erro: Insufficient Gas

```bash
# Requisitar mais tokens
sui client faucet

# Ou aumentar gas budget
--gas-budget 200000000
```

### Erro: Object Not Found

```bash
# Verificar se o objeto existe
sui client object $OBJECT_ID

# Verificar se você é o dono
sui client objects
```

### Erro: Type Mismatch

```bash
# Rebuild do projeto
sui move build --force

# Verificar que está usando os IDs corretos
```

### Build Failures

```bash
# Limpar e rebuild
sui move clean
sui move build

# Atualizar dependências
sui move build --fetch-deps
```

## 📞 Suporte

- **Sui Discord**: https://discord.gg/sui
- **Documentação**: https://docs.sui.io
- **Forum**: https://forums.sui.io
- **GitHub Issues**: Abra uma issue no repositório

---

**Boa sorte com seu deploy! 🚀**
