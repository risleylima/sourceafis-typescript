// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { MinutiaPair } from '../matcher/MinutiaPair';

export class ConsistentEdgePair {
  readonly probeFrom: number;
  readonly probeTo: number;
  readonly candidateFrom: number;
  readonly candidateTo: number;

  constructor(pair: MinutiaPair) {
    this.probeFrom = pair.probeRef;
    this.probeTo = pair.probe;
    this.candidateFrom = pair.candidateRef;
    this.candidateTo = pair.candidate;
  }
}

