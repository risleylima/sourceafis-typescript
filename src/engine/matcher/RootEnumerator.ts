// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { EdgeShape } from '../features/EdgeShape';
import { SearchTemplate } from '../templates/SearchTemplate';
import { Parameters } from '../configuration/Parameters';
import { EdgeHashes } from './EdgeHashes';
import { RootList } from './RootList';
import { Probe } from './Probe';

export class RootEnumerator {
  static enumerate(probe: Probe, candidate: SearchTemplate, roots: RootList): void {
    const cminutiae = candidate.minutiae;
    let lookups = 0;
    let tried = 0;
    
    for (const shortEdges of [false, true]) {
      for (let period = 1; period < cminutiae.length; period++) {
        for (let phase = 0; phase <= period; phase++) {
          for (let creference = phase; creference < cminutiae.length; creference += period + 1) {
            const cneighbor = (creference + period) % cminutiae.length;
            const cedge = new EdgeShape(cminutiae[creference], cminutiae[cneighbor]);
            
            if ((cedge.length >= Parameters.MIN_ROOT_EDGE_LENGTH) !== shortEdges) {
              continue;
            }
            
            const matches = probe.hash.get(EdgeHashes.hash(cedge));
            if (matches) {
              for (const match of matches) {
                if (EdgeHashes.matching(match, cedge)) {
                  const duplicateKey = (match.reference() << 16) | creference;
                  if (!roots.duplicates.has(duplicateKey)) {
                    roots.duplicates.add(duplicateKey);
                    const pair = roots.pool.allocate();
                    pair.probe = match.reference();
                    pair.candidate = creference;
                    roots.add(pair);
                  }
                  tried++;
                  if (tried >= Parameters.MAX_TRIED_ROOTS) {
                    return;
                  }
                }
              }
            }
            
            lookups++;
            if (lookups >= Parameters.MAX_ROOT_EDGE_LOOKUPS) {
              return;
            }
          }
        }
      }
    }
  }
}

