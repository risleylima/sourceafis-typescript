# SourceAFIS para TypeScript

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)

> Motor de reconhecimento de impressões digitais em TypeScript/Node.js

Port completo e otimizado do [SourceAFIS](https://sourceafis.machinezoo.com/) para TypeScript/Node.js, mantendo 100% de compatibilidade com a implementação Java original.

## 📋 Índice

- [Características](#-características)
- [Instalação](#-instalação)
- [Início Rápido](#-início-rápido)
- [Documentação](#-documentação)
- [Exemplos](#-exemplos)
- [Performance](#-performance)
- [Testes](#-testes)
- [Arquitetura](#-arquitetura)
- [Compatibilidade](#-compatibilidade)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

## ✨ Características

### 🎯 Funcionalidades Principais

- ✅ **Extração de Minutiae**: Detecção automática de pontos característicos
- ✅ **Matching 1:1**: Comparação de duas impressões digitais
- ✅ **Busca 1:N**: Pesquisa em banco de dados de impressões digitais
- ✅ **Serialização**: Templates em formato CBOR para armazenamento eficiente
- ✅ **Codecs ANSI/ISO**: Suporte completo para formatos padrão da indústria

### 🔧 Formatos Suportados

#### Formatos de Template:
- **ANSI INCITS 378-2004**
- **ANSI INCITS 378-2009**
- **ANSI INCITS 378-2009 Amendment 1**
- **ISO/IEC 19794-2:2005**
- **ISO/IEC 19794-2:2011**

#### Formatos de Imagem:
- PNG, JPEG, BMP, TIFF e outros (via `sharp`)

### ⚡ Performance

- **Extração de template**: ~120-200ms por impressão digital
- **Matching 1:1**: ~1-10ms por comparação
- **Busca 1:N**: Escalável linearmente com tamanho do banco

### 🎨 Qualidade do Código

- 100% TypeScript com tipagem forte
- Alinhamento completo com código fonte Java original
- Validação contra `fingerprintio-java`
- Testes unitários abrangentes
- Documentação inline completa

## 📦 Instalação

```bash
npm install sourceafis-typescript
```

### Dependências

```json
{
  "node": ">=18.0.0",
  "typescript": ">=5.0.0"
}
```

## 🚀 Início Rápido

### Exemplo Básico: Matching 1:1

```typescript
import { FingerprintTemplate, FingerprintMatcher, FingerprintImage, FingerprintImageOptions } from 'sourceafis-typescript';
import * as fs from 'fs';
import sharp from 'sharp';

async function compareFinger prints() {
  // 1. Carregar imagens
  const probeBuffer = fs.readFileSync('probe.png');
  const candidateBuffer = fs.readFileSync('candidate.png');
  
  // 2. Converter para raw grayscale
  const { data: probeData, info: probeInfo } = await sharp(probeBuffer)
    .raw()
    .grayscale()
    .toBuffer({ resolveWithObject: true });
  
  const { data: candidateData, info: candidateInfo } = await sharp(candidateBuffer)
    .raw()
    .grayscale()
    .toBuffer({ resolveWithObject: true });
  
  // 3. Criar FingerprintImage
  const probeImage = new FingerprintImage(
    probeInfo.width!,
    probeInfo.height!,
    probeData,
    new FingerprintImageOptions().dpi(500)
  );
  
  const candidateImage = new FingerprintImage(
    candidateInfo.width!,
    candidateInfo.height!,
    candidateData,
    new FingerprintImageOptions().dpi(500)
  );
  
  // 4. Extrair templates
  const probeTemplate = new FingerprintTemplate(probeImage);
  const candidateTemplate = new FingerprintTemplate(candidateImage);
  
  // 5. Comparar
  const matcher = new FingerprintMatcher(probeTemplate);
  const score = matcher.match(candidateTemplate);
  
  // 6. Decisão
  const threshold = 40; // FMR 0.01% (recomendado)
  if (score >= threshold) {
    console.log(`✅ MATCH! Score: ${score.toFixed(2)}`);
  } else {
    console.log(`❌ NO MATCH. Score: ${score.toFixed(2)}`);
  }
}
```

### Serialização de Templates

```typescript
// Serializar para armazenamento
const serialized = probeTemplate.toByteArray();
fs.writeFileSync('template.dat', serialized);

// Deserializar
const loaded = new FingerprintTemplate(
  fs.readFileSync('template.dat')
);
```

### Busca 1:N em Banco de Dados

```typescript
async function searchInDatabase(probe: FingerprintTemplate, database: FingerprintTemplate[]) {
  const matcher = new FingerprintMatcher(probe);
  const threshold = 40;
  
  const matches = database
    .map((candidate, index) => ({
      index,
      score: matcher.match(candidate)
    }))
    .filter(result => result.score >= threshold)
    .sort((a, b) => b.score - a.score);
  
  return matches;
}
```

## 📚 Documentação

### Configuração de DPI

O SourceAFIS **não é invariante de escala**. Configure o DPI correto:

```typescript
const options = new FingerprintImageOptions().dpi(500); // Padrão: 500 DPI
```

| DPI Comum | Uso |
|-----------|-----|
| 500 | Padrão da indústria (recomendado) |
| 1000 | Scanners de alta resolução |
| 197 | Conversão de resolução ANSI/ISO |

### Thresholds de Correspondência

| Threshold | FMR (False Match Rate) | Uso Recomendado |
|-----------|------------------------|-----------------|
| **40+** | **0.01%** | **Aplicações de segurança (recomendado)** |
| 30 | 0.1% | Aplicações de conveniência |
| 20 | 1% | Aplicações de baixa segurança |
| 10 | 10% | Testes e desenvolvimento |

**FMR** (False Match Rate): Taxa de falsos positivos
**FNMR** (False Non-Match Rate): Taxa de falsos negativos

> ⚠️ **Nota**: Aumentar o threshold reduz FMR mas aumenta FNMR. Ajuste conforme necessidade da aplicação.

### Qualidade de Impressões Digitais

Para melhores resultados:

- ✅ Imagens nítidas e bem iluminadas
- ✅ Dedos limpos e secos
- ✅ Pressão adequada no sensor
- ✅ Resolução mínima de 500 DPI
- ❌ Evitar imagens borradas ou com ruído excessivo

## 💡 Exemplos

### Exemplo 1: Verificação de Identidade

```typescript
async function verifyIdentity(userTemplate: Buffer, capturedImage: Buffer): Promise<boolean> {
  // Template do usuário (armazenado)
  const storedTemplate = new FingerprintTemplate(userTemplate);
  
  // Template da captura atual
  const { data, info } = await sharp(capturedImage).raw().grayscale().toBuffer({ resolveWithObject: true });
  const liveImage = new FingerprintImage(info.width!, info.height!, data, new FingerprintImageOptions().dpi(500));
  const liveTemplate = new FingerprintTemplate(liveImage);
  
  // Comparar
  const matcher = new FingerprintMatcher(storedTemplate);
  const score = matcher.match(liveTemplate);
  
  return score >= 40;
}
```

### Exemplo 2: Cadastramento de Usuário

```typescript
async function enrollUser(userId: string, fingerprints: Buffer[]): Promise<void> {
  const templates: Buffer[] = [];
  
  for (const fp of fingerprints) {
    const { data, info } = await sharp(fp).raw().grayscale().toBuffer({ resolveWithObject: true });
    const image = new FingerprintImage(info.width!, info.height!, data, new FingerprintImageOptions().dpi(500));
    const template = new FingerprintTemplate(image);
    templates.push(template.toByteArray());
  }
  
  // Salvar no banco de dados
  await database.saveUserTemplates(userId, templates);
}
```

### Exemplo 3: Performance Monitoring

```typescript
function monitorPerformance() {
  const start = Date.now();
  
  // Extração
  const extractStart = Date.now();
  const template = new FingerprintTemplate(image);
  const extractTime = Date.now() - extractStart;
  
  // Matching
  const matchStart = Date.now();
  const matcher = new FingerprintMatcher(template);
  const score = matcher.match(candidateTemplate);
  const matchTime = Date.now() - matchStart;
  
  console.log(`Extração: ${extractTime}ms`);
  console.log(`Matching: ${matchTime}ms`);
  console.log(`Memória template: ${template.memory()} bytes`);
  console.log(`Memória matcher: ${matcher.memory()} bytes`);
}
```

## 🧪 Testes

### Executar Testes

```bash
# Todos os testes
npm test

# Com cobertura
npm test -- --coverage

# Watch mode
npm test -- --watch
```

### Estrutura de Testes

```
tests/
├── primitives/
│   └── IntPoint.test.ts
├── FingerprintTemplate.test.ts
├── FingerprintMatcher.test.ts
└── integration/
    └── matching.test.ts
```

## 🏗️ Arquitetura

```
src/
├── index.ts                      # Exports públicas
├── FingerprintTemplate.ts        # Template de impressão digital
├── FingerprintMatcher.ts         # Matcher 1:N
├── FingerprintImage.ts           # Imagem de impressão digital
├── FingerprintImageOptions.ts    # Configuração de imagem
├── FingerprintCompatibility.ts   # Versioning
├── FingerprintTransparency.ts    # Transparency logging
└── engine/
    ├── primitives/               # Estruturas de dados (IntPoint, BlockMap, etc)
    ├── features/                 # Minutiae e características
    ├── extractor/                # Extração de features
    │   ├── minutiae/            # Filtros de minutiae
    │   └── skeletons/           # Skeletonização
    ├── matcher/                  # Algoritmo de matching
    │   ├── MatcherEngine.ts     # Engine principal
    │   ├── EdgeHashes.ts        # Hash de arestas
    │   └── Scoring.ts           # Cálculo de score
    ├── templates/                # Serialização
    │   ├── codecs/              # Codecs ANSI/ISO
    │   ├── PersistentTemplate.ts
    │   └── SearchTemplate.ts
    ├── transparency/             # Logging e debugging
    └── configuration/            # Parâmetros do algoritmo
```

## 🔄 Compatibilidade

### ✅ Compatível com SourceAFIS Java

Este port é **100% compatível** com o SourceAFIS Java original:

- ✅ Templates gerados são intercambiáveis
- ✅ Scores de matching são idênticos
- ✅ Codecs ANSI/ISO validados contra `fingerprintio-java`
- ✅ Algoritmo de extração alinhado bit-a-bit

### Diferenças de Plataforma

| Aspecto | Java | TypeScript |
|---------|------|-----------|
| **Tipos Primitivos** | `int`, `short`, `float` | `number` |
| **Arrays** | Typed arrays | `number[]` ou `Uint8Array` |
| **Threading** | Multi-thread | Single-thread (Node.js) |
| **Serialização** | Jackson | `cbor` |
| **Imagens** | ImageIO | `sharp` |

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, siga estas diretrizes:

1. **Fork** o repositório
2. Crie uma **branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

### Diretrizes

- Mantenha alinhamento com código Java original
- Adicione testes para novas funcionalidades
- Atualize documentação conforme necessário
- Siga o style guide do TypeScript

## 📄 Licença

Apache License 2.0 - veja [LICENSE](LICENSE) para detalhes.

## 🙏 Créditos

- **SourceAFIS Original**: [Robert Važan](https://sourceafis.machinezoo.com/)
- **FingerprintIO**: [MachinezOo](https://fingerprintio.machinezoo.com/)
- **Port TypeScript**: Desenvolvido com base no código fonte oficial

## 📞 Suporte

- **Documentação**: [SourceAFIS Docs](https://sourceafis.machinezoo.com/)
- **Issues**: [GitHub Issues](https://github.com/seu-usuario/sourceafis-typescript/issues)
- **Discussions**: [GitHub Discussions](https://github.com/seu-usuario/sourceafis-typescript/discussions)

## 🔗 Links Úteis

- [SourceAFIS Original](https://sourceafis.machinezoo.com/)
- [Algoritmo Explicado](https://sourceafis.machinezoo.com/algorithm)
- [ANSI 378-2004 Spec](https://templates.machinezoo.com/ansi378-2004)
- [ISO 19794-2 Spec](https://templates.machinezoo.com/iso-19794-2-2005)
- [FingerprintIO](https://fingerprintio.machinezoo.com/)

---

<p align="center">
  Feito com ❤️ para a comunidade de biometria
</p>
