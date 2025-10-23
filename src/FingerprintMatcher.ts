// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FingerprintTemplate } from './FingerprintTemplate';
import { MemoryEstimates } from './engine/primitives/MemoryEstimates';

interface Probe {
  template: any;
  hash: Map<number, any[]>;
  memory(): number;
}

/**
 * Representação de template de impressão digital otimizada para correspondência 1:N rápida.
 * FingerprintMatcher mantém estruturas de dados que melhoram a velocidade de correspondência
 * ao custo de alguma RAM. Ele pode eficientemente corresponder uma impressão digital de prova
 * a muitas impressões digitais candidatas.
 * 
 * Um novo matcher é criado passando o template de impressão digital de prova para o
 * construtor FingerprintMatcher(FingerprintTemplate).
 * Templates de impressões digitais candidatas são então passados um por um para o método match(FingerprintTemplate).
 */
export class FingerprintMatcher {
  private probe: Probe;
  
  /**
   * Cria representação de template de impressão digital otimizada para correspondência 1:N rápida.
   * Uma vez que o template de prova é processado, templates candidatos podem ser comparados a ele
   * chamando match(FingerprintTemplate).
   * 
   * Este construtor é caro em termos de consumo de RAM e uso de CPU.
   * O FingerprintMatcher inicializado deve ser reutilizado para múltiplas chamadas de
   * match(FingerprintTemplate) em correspondência 1:N.
   * 
   * @param probe template de impressão digital de prova a ser correspondido com impressões digitais candidatas
   * @throws Error se probe for null
   */
  constructor(probe: FingerprintTemplate) {
    if (!probe) {
      throw new Error('Probe template cannot be null');
    }
    
    const EdgeHashes = require('./engine/matcher/EdgeHashes').EdgeHashes;
    const ProbeClass = require('./engine/matcher/Probe').Probe;
    
    const template = probe.inner;
    this.probe = new ProbeClass(template, EdgeHashes.build(template));
  }
  
  /**
   * Corresponde impressão digital candidata à impressão digital de prova e calcula score de similaridade.
   * A impressão digital candidata no parâmetro candidate é correspondida à impressão digital de prova
   * previamente passada para o construtor FingerprintMatcher(FingerprintTemplate).
   * 
   * O score de similaridade retornado é um número não-negativo que aumenta com a similaridade
   * entre as impressões digitais de prova e candidata.
   * A aplicação deve comparar o score a um limite com a expressão (score >= threshold) para
   * chegar a uma decisão booleana de correspondência/não-correspondência.
   * Limite 10 corresponde a FMR (False Match Rate) de 10%, limite 20 a FMR 1%,
   * limite 30 a FMR 0.1%, e assim por diante.
   * 
   * Limite recomendado é 40, que corresponde a FMR 0.01%.
   * A correspondência entre limite e FMR é aproximada e varia com a qualidade das
   * impressões digitais sendo correspondidas.
   * Aumentar o limite rapidamente reduz FMR, mas também lentamente aumenta FNMR (False Non-Match Rate).
   * O limite deve ser ajustado às necessidades da aplicação.
   * 
   * Este método é thread-safe. Múltiplas threads podem corresponder candidatos contra
   * um único FingerprintMatcher.
   * 
   * @param candidate template de impressão digital a ser correspondido com a impressão digital de prova representada por este FingerprintMatcher
   * @returns score de similaridade entre impressões digitais de prova e candidata
   * @throws Error se candidate for null
   */
  match(candidate: FingerprintTemplate): number {
    if (!candidate) {
      throw new Error('Candidate template cannot be null');
    }
    
    const MatcherEngine = require('./engine/matcher/MatcherEngine').MatcherEngine;
    return MatcherEngine.match(this.probe, candidate.inner);
  }
  
  /**
   * Estima o consumo de memória deste objeto.
   * Esta é uma estimativa profunda, incluindo todos os objetos aninhados.
   * A estimativa deve ser razoavelmente precisa na maioria dos ambientes Node.js.
   * 
   * @returns consumo de memória estimado deste objeto em bytes
   */
  memory(): number {
    return MemoryEstimates.object(MemoryEstimates.REFERENCE, MemoryEstimates.REFERENCE) +
           this.probe.memory();
  }
}

