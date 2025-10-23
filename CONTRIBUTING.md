# Guia de Contribuição

Obrigado por seu interesse em contribuir com o SourceAFIS TypeScript! 🎉

## 📋 Índice

- [Código de Conduta](#código-de-conduta)
- [Como Contribuir](#como-contribuir)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Diretrizes de Desenvolvimento](#diretrizes-de-desenvolvimento)
- [Processo de Pull Request](#processo-de-pull-request)
- [Estilo de Código](#estilo-de-código)
- [Testes](#testes)
- [Documentação](#documentação)

## Código de Conduta

Este projeto adere a um código de conduta. Ao participar, você concorda em manter um ambiente respeitoso e profissional.

## Como Contribuir

### 🐛 Reportar Bugs

1. Verifique se o bug já foi reportado nas [Issues](https://github.com/seu-usuario/sourceafis-typescript/issues)
2. Se não, crie uma nova issue com:
   - Título claro e descritivo
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Versão do Node.js e TypeScript
   - Screenshots (se aplicável)

### ✨ Sugerir Funcionalidades

1. Verifique se a sugestão já existe
2. Crie uma issue descrevendo:
   - Problema que resolve
   - Solução proposta
   - Alternativas consideradas
   - Impacto no projeto

### 🔧 Contribuir com Código

1. **Fork** o repositório
2. **Clone** seu fork
3. Crie uma **branch** para sua feature
4. Faça suas mudanças
5. **Commit** com mensagens claras
6. **Push** para seu fork
7. Abra um **Pull Request**

## Configuração do Ambiente

### Pré-requisitos

```bash
Node.js >= 18.0.0
npm >= 9.0.0
TypeScript >= 5.0.0
```

### Setup

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/sourceafis-typescript.git
cd sourceafis-typescript

# Instale dependências
npm install

# Build
npm run build

# Execute testes
npm test
```

## Diretrizes de Desenvolvimento

### 🎯 Princípios

1. **Alinhamento com Java**: Manter compatibilidade com SourceAFIS Java original
2. **Type Safety**: 100% TypeScript tipado
3. **Performance**: Otimizar sem sacrificar legibilidade
4. **Testabilidade**: Código deve ser facilmente testável
5. **Documentação**: Documente código complexo

### 📁 Estrutura de Arquivos

```
src/
├── engine/              # Core do algoritmo
│   ├── primitives/     # Estruturas de dados
│   ├── extractor/      # Extração de features
│   ├── matcher/        # Matching
│   └── templates/      # Serialização
├── *.ts                # API pública
└── index.ts            # Exports
```

### 🔍 Validação Contra Java

Ao modificar algoritmos:

1. Compare com código fonte Java em `biometrics/sourceafis-java/`
2. Valide com código fonte `fingerprintio-java/` para codecs
3. Execute testes de integração
4. Verifique scores de matching

## Processo de Pull Request

### Checklist

Antes de submeter, certifique-se de:

- [ ] Código compila sem erros (`npm run build`)
- [ ] Todos os testes passam (`npm test`)
- [ ] Testes adicionados para novas funcionalidades
- [ ] Documentação atualizada
- [ ] CHANGELOG.md atualizado
- [ ] Commits seguem convenção
- [ ] Branch atualizada com `main`

### Template de PR

```markdown
## Descrição
Breve descrição das mudanças.

## Tipo de Mudança
- [ ] Bug fix
- [ ] Nova funcionalidade
- [ ] Breaking change
- [ ] Documentação

## Como Testar
Passos para testar as mudanças.

## Checklist
- [ ] Build sem erros
- [ ] Testes passando
- [ ] Documentação atualizada
- [ ] CHANGELOG atualizado
```

## Estilo de Código

### TypeScript

```typescript
// ✅ BOM
export class FingerprintTemplate {
  private readonly inner: SearchTemplate;
  
  constructor(image: FingerprintImage) {
    // ...
  }
  
  /**
   * Serializa o template para armazenamento.
   * @returns Buffer com template serializado
   */
  toByteArray(): Buffer {
    // ...
  }
}

// ❌ RUIM
export class FingerprintTemplate {
  private inner;  // Sem tipo
  
  constructor(image) {  // Sem tipo
    // ...
  }
  
  toByteArray() {  // Sem documentação
    // ...
  }
}
```

### Nomenclatura

- **Classes**: `PascalCase`
- **Métodos/Funções**: `camelCase`
- **Constantes**: `UPPER_SNAKE_CASE`
- **Arquivos**: `PascalCase.ts`

### Comentários

```typescript
// Comentário de linha única para explicações simples

/**
 * Documentação JSDoc para funções públicas.
 * 
 * @param template Template a ser comparado
 * @returns Score de similaridade
 */
```

## Testes

### Estrutura

```typescript
describe('ComponentName', () => {
  describe('methodName', () => {
    it('should do something specific', () => {
      // Arrange
      const input = createTestData();
      
      // Act
      const result = component.method(input);
      
      // Assert
      expect(result).toBe(expected);
    });
  });
});
```

### Cobertura

- Mínimo 80% de cobertura
- 100% para código crítico
- Testes unitários + integração

### Executar Testes

```bash
# Todos os testes
npm test

# Com cobertura
npm test -- --coverage

# Watch mode
npm test -- --watch

# Arquivo específico
npm test -- IntPoint.test.ts
```

## Documentação

### Inline

```typescript
/**
 * Compara impressão digital candidata com probe.
 * 
 * Score retornado é não-negativo e aumenta com similaridade.
 * Threshold recomendado é 40 (FMR 0.01%).
 * 
 * @param candidate Template candidato
 * @returns Score de similaridade
 * @throws Error se candidate for null
 * 
 * @example
 * ```typescript
 * const matcher = new FingerprintMatcher(probe);
 * const score = matcher.match(candidate);
 * if (score >= 40) {
 *   console.log('Match!');
 * }
 * ```
 */
match(candidate: FingerprintTemplate): number {
  // ...
}
```

### README

- Mantenha exemplos atualizados
- Adicione novos casos de uso
- Atualize tabelas de compatibilidade

### CHANGELOG

```markdown
## [Unreleased]

### Adicionado
- Nova funcionalidade X

### Corrigido
- Bug Y

### Modificado
- Melhoria Z
```

## Mensagens de Commit

### Formato

```
<tipo>(<escopo>): <descrição>

<corpo opcional>

<rodapé opcional>
```

### Tipos

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Manutenção

### Exemplos

```bash
feat(matcher): adicionar suporte para matching paralelo
fix(codec): corrigir codificação de ângulos em ANSI 378-2004
docs(readme): atualizar exemplos de uso
test(primitives): adicionar testes para IntPoint
```

## Recursos

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [SourceAFIS Algorithm](https://sourceafis.machinezoo.com/algorithm)
- [SourceAFIS Java Source](https://github.com/robertvazan/sourceafis-java)

## Perguntas?

- Abra uma [Discussion](https://github.com/seu-usuario/sourceafis-typescript/discussions)
- Entre em contato com os mantenedores

---

Obrigado por contribuir! 🙌

