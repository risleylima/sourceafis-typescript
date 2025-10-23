// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import * as cbor from 'cbor';
import { FingerprintImage } from './FingerprintImage';
import { SearchTemplate } from './engine/templates/SearchTemplate';
import { PersistentTemplate } from './engine/templates/PersistentTemplate';
import { MemoryEstimates } from './engine/primitives/MemoryEstimates';

/**
 * Descrição biométrica de uma impressão digital adequada para correspondência eficiente.
 * O template de impressão digital contém características de alto nível, especificamente
 * terminações e bifurcações de cristas (juntas chamadas de minúcias).
 * A imagem original não é preservada no template e não há como reconstruir a
 * impressão digital original a partir de seu template.
 * 
 * FingerprintImage pode ser convertido em template chamando o construtor FingerprintTemplate(FingerprintImage).
 * 
 * Como o processamento de imagem é caro, as aplicações devem cachear templates serializados.
 * A serialização no formato CBOR é realizada pelo método toByteArray().
 * O template CBOR pode ser desserializado chamando o construtor FingerprintTemplate(Buffer).
 * 
 * A correspondência é realizada construindo um FingerprintMatcher,
 * passando a impressão digital de prova para seu construtor FingerprintMatcher(FingerprintTemplate),
 * e então passando impressões digitais candidatas para seu método match(FingerprintTemplate).
 * 
 * FingerprintTemplate contém dois tipos de dados: características de impressão digital e
 * estruturas de dados de busca. As estruturas de dados de busca aceleram a correspondência
 * ao custo de alguma RAM. Apenas as características são serializadas. As estruturas de dados
 * de busca são recomputadas após cada desserialização.
 */
export class FingerprintTemplate {
  private _inner: SearchTemplate = SearchTemplate.EMPTY;
  
  constructor(image: FingerprintImage);
  constructor(serialized: Buffer);
  constructor(search: SearchTemplate); // Construtor interno para FingerprintCompatibility
  constructor(imageOrSerializedOrSearch: FingerprintImage | Buffer | SearchTemplate) {
    // Construtor interno para SearchTemplate (usado por FingerprintCompatibility)
    if (imageOrSerializedOrSearch instanceof SearchTemplate) {
      this._inner = imageOrSerializedOrSearch;
      return;
    }
    
    const imageOrSerialized = imageOrSerializedOrSearch;
    if (imageOrSerialized instanceof FingerprintImage) {
      // Criar template a partir de imagem
      const FeatureExtractor = require('./engine/extractor/FeatureExtractor').FeatureExtractor;
      this._inner = new SearchTemplate(
        FeatureExtractor.extract(imageOrSerialized.matrix, imageOrSerialized.dpi)
      );
    } else if (imageOrSerialized instanceof Buffer) {
      // Desserializar template
      try {
        const decoded = cbor.decode(imageOrSerialized) as any;
        const persistent = Object.assign(new PersistentTemplate(), decoded);
        persistent.validate();
        this._inner = new SearchTemplate(persistent.mutable());
      } catch (error) {
        throw new Error(`Failed to deserialize template: ${error}`);
      }
    }
  }
  
  /**
   * Obtém o template vazio de fallback sem dados biométricos.
   * O template vazio é útil como fallback para simplificar o código.
   * Ele não contém dados biométricos e não corresponde a nenhum outro template, incluindo ele mesmo.
   * Existe apenas uma instância global. Este método não instancia novos objetos.
   * 
   * @returns template vazio
   */
  static empty(): FingerprintTemplate {
    return EMPTY;
  }
  
  /**
   * Serializa template de impressão digital em array de bytes.
   * O template serializado pode ser armazenado em um banco de dados ou enviado pela rede.
   * Ele pode então ser desserializado chamando o construtor FingerprintTemplate(Buffer).
   * Persistir templates junto com imagens de impressões digitais permite que as aplicações
   * iniciem mais rápido, porque a desserialização de templates é mais de 100x mais rápida
   * que a re-extração da imagem de impressão digital.
   * 
   * O template serializado exclui estruturas de busca que FingerprintTemplate mantém para
   * acelerar a correspondência. O template serializado é, portanto, muito menor que
   * FingerprintTemplate na memória.
   * 
   * O formato de serialização pode mudar a cada versão do SourceAFIS. Não há compatibilidade
   * retroativa de templates. As aplicações devem preservar imagens de impressões digitais brutas,
   * para que os templates possam ser re-extraídos após atualização do SourceAFIS.
   * 
   * @returns template de impressão digital serializado em formato CBOR
   */
  toByteArray(): Buffer {
    const persistent = new PersistentTemplate(this._inner.features());
    return cbor.encode(persistent);
  }
  
  /**
   * Estima o consumo de memória do template.
   * O consumo de memória (RAM) de templates é geralmente muito maior que o tamanho serializado.
   * A estimativa deve ser razoavelmente precisa na maioria dos ambientes Node.js.
   * 
   * @returns consumo de memória estimado do template em bytes
   */
  memory(): number {
    return MemoryEstimates.object(MemoryEstimates.REFERENCE + 8, 8) + this._inner.memory();
  }
  
  /**
   * @internal
   * Acesso interno ao template de busca
   */
  get inner(): SearchTemplate {
    return this._inner;
  }
}

const EMPTY = (() => {
  const instance = Object.create(FingerprintTemplate.prototype);
  instance._inner = SearchTemplate.EMPTY;
  return instance as FingerprintTemplate;
})();

