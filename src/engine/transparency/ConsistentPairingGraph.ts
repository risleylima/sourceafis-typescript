// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { PairingGraph } from '../matcher/PairingGraph';
import { ConsistentMinutiaPair } from './ConsistentMinutiaPair';
import { ConsistentEdgePair } from './ConsistentEdgePair';

export class ConsistentPairingGraph {
  readonly root: ConsistentMinutiaPair;
  readonly tree: ConsistentEdgePair[];
  readonly support: ConsistentEdgePair[];

  constructor(pairing: PairingGraph) {
    this.root = new ConsistentMinutiaPair(
      pairing.tree[0]!.probe,
      pairing.tree[0]!.candidate
    );
    
    this.tree = pairing.tree
      .slice(1, pairing.count)
      .filter((p): p is NonNullable<typeof p> => p !== null)
      .map((p) => new ConsistentEdgePair(p));
    
    this.support = pairing.supportList.map((p) => new ConsistentEdgePair(p));
  }
}

