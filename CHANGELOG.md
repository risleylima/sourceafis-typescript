# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2025-01-23

### ✨ Adicionado

#### Core
- Implementação completa do SourceAFIS para TypeScript
- Extração de minutiae de impressões digitais
- Matching 1:1 e busca 1:N
- Serialização de templates em formato CBOR
- Suporte para múltiplos formatos de imagem (PNG, JPEG, BMP, TIFF)

#### Codecs
- ANSI INCITS 378-2004
- ANSI INCITS 378-2009
- ANSI INCITS 378-2009 Amendment 1
- ISO/IEC 19794-2:2005
- ISO/IEC 19794-2:2011

#### Funcionalidades
- `FingerprintTemplate` - Geração e serialização de templates
- `FingerprintMatcher` - Comparação de impressões digitais
- `FingerprintImage` - Processamento de imagens
- `FingerprintImageOptions` - Configuração de DPI e opções
- Transparency logging para debugging
- Estimativa de uso de memória

#### Engine
- **Primitives**: Estruturas de dados otimizadas (IntPoint, BlockMap, etc)
- **Extractor**: Algoritmo completo de extração de features
- **Matcher**: Engine de matching com hash de arestas
- **Templates**: Sistema de serialização e codecs
- **Transparency**: Sistema de logging para debugging

#### Testes
- Testes unitários com Jest
- Cobertura de código
- Testes de integração
- Validação contra código fonte Java original

#### Documentação
- README completo com exemplos
- Documentação inline no código
- Guia de início rápido
- Exemplos de uso

### 🔧 Corrigido

- Alinhamento completo com SourceAFIS Java original
- Estrutura de minúcias nos codecs ANSI/ISO (type << 14)
- Versões corretas dos codecs (' 20\0' para ANSI 378-2004)
- Loop infinito em `PixelwiseOrientations` (BigInt precision)
- Compatibilidade de `ReversedList` com `CircularList`
- Implementação de `equals()` e `hashCode()` em primitives
- Operadores bitwise em `BooleanMatrix.merge()`
- Conversão de tipos em `HistogramCube` e `IntMatrix`
- ThreadLocal para Node.js
- TransparencySink com CBOR serialization

### 📝 Documentado

- Arquitetura do projeto
- Guia de performance
- Configuração de thresholds
- Exemplos de uso prático
- API documentation
- Compatibilidade com Java

### ⚡ Performance

- Extração de template: ~120-200ms
- Matching 1:1: ~1-10ms
- Busca 1:N: Escala linear

### 🧪 Qualidade

- 100% TypeScript com tipagem forte
- Validação contra fingerprintio-java
- Testes unitários abrangentes
- Linting e formatação
- Build sem erros

## [0.1.0] - Desenvolvimento Inicial

### Adicionado
- Port inicial do SourceAFIS Java
- Estrutura básica do projeto
- Configuração TypeScript
- Dependências principais

---

## Formato das Mudanças

- `✨ Adicionado` - Nova funcionalidade
- `🔧 Corrigido` - Correção de bug
- `🔄 Modificado` - Mudança em funcionalidade existente
- `🗑️ Removido` - Funcionalidade removida
- `📝 Documentado` - Mudanças na documentação
- `⚡ Performance` - Melhorias de performance
- `🔒 Segurança` - Correções de segurança
- `🧪 Testes` - Adição ou mudança de testes

## Links

- [Repositório](https://github.com/seu-usuario/sourceafis-typescript)
- [SourceAFIS Original](https://sourceafis.machinezoo.com/)
- [Issues](https://github.com/seu-usuario/sourceafis-typescript/issues)

