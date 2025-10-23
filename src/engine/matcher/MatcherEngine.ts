// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Probe } from './Probe';
import { SearchTemplate } from '../templates/SearchTemplate';
import { TransparencySink } from '../transparency/TransparencySink';
import { MatcherThread } from './MatcherThread';
import { RootEnumerator } from './RootEnumerator';
import { EdgeSpider } from './EdgeSpider';
import { Scoring } from './Scoring';

export class MatcherEngine {
  static match(probe: Probe, candidate: SearchTemplate): number {
    const transparency = TransparencySink.current();
    const thread = MatcherThread.current();
    
    try {
      thread.pairing.reserveProbe(probe);
      thread.pairing.reserveCandidate(candidate);
      thread.pairing.supportEnabled = transparency.acceptsPairing();
      
      RootEnumerator.enumerate(probe, candidate, thread.roots);
      transparency.logRootPairs(thread.roots.count, thread.roots.pairs);
      
      let high = 0;
      let best = -1;
      
      for (let i = 0; i < thread.roots.count; i++) {
        EdgeSpider.crawl(
          probe.template.edges,
          candidate.edges,
          thread.pairing,
          thread.roots.pairs[i]!,
          thread.queue
        );
        
        transparency.logPairing(thread.pairing);
        Scoring.compute(probe.template, candidate, thread.pairing, thread.score);
        transparency.logScore(thread.score);
        
        const partial = thread.score.shapedScore;
        if (best < 0 || partial > high) {
          high = partial;
          best = i;
        }
        
        thread.pairing.clear();
      }
      
      if (best >= 0 && (transparency.acceptsBestPairing() || transparency.acceptsBestScore())) {
        thread.pairing.supportEnabled = transparency.acceptsBestPairing();
        EdgeSpider.crawl(
          probe.template.edges,
          candidate.edges,
          thread.pairing,
          thread.roots.pairs[best]!,
          thread.queue
        );
        
        transparency.logBestPairing(thread.pairing);
        Scoring.compute(probe.template, candidate, thread.pairing, thread.score);
        transparency.logBestScore(thread.score);
        thread.pairing.clear();
      }
      
      thread.roots.discard();
      transparency.logBestMatch(best);
      
      return high;
    } catch (ex) {
      MatcherThread.kill();
      throw ex;
    }
  }
}


