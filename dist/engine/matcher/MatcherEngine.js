"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatcherEngine = void 0;
const TransparencySink_1 = require("../transparency/TransparencySink");
const MatcherThread_1 = require("./MatcherThread");
const RootEnumerator_1 = require("./RootEnumerator");
const EdgeSpider_1 = require("./EdgeSpider");
const Scoring_1 = require("./Scoring");
class MatcherEngine {
    static match(probe, candidate) {
        const transparency = TransparencySink_1.TransparencySink.current();
        const thread = MatcherThread_1.MatcherThread.current();
        try {
            thread.pairing.reserveProbe(probe);
            thread.pairing.reserveCandidate(candidate);
            thread.pairing.supportEnabled = transparency.acceptsPairing();
            RootEnumerator_1.RootEnumerator.enumerate(probe, candidate, thread.roots);
            transparency.logRootPairs(thread.roots.count, thread.roots.pairs);
            let high = 0;
            let best = -1;
            for (let i = 0; i < thread.roots.count; i++) {
                EdgeSpider_1.EdgeSpider.crawl(probe.template.edges, candidate.edges, thread.pairing, thread.roots.pairs[i], thread.queue);
                transparency.logPairing(thread.pairing);
                Scoring_1.Scoring.compute(probe.template, candidate, thread.pairing, thread.score);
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
                EdgeSpider_1.EdgeSpider.crawl(probe.template.edges, candidate.edges, thread.pairing, thread.roots.pairs[best], thread.queue);
                transparency.logBestPairing(thread.pairing);
                Scoring_1.Scoring.compute(probe.template, candidate, thread.pairing, thread.score);
                transparency.logBestScore(thread.score);
                thread.pairing.clear();
            }
            thread.roots.discard();
            transparency.logBestMatch(best);
            return high;
        }
        catch (ex) {
            MatcherThread_1.MatcherThread.kill();
            throw ex;
        }
    }
}
exports.MatcherEngine = MatcherEngine;
//# sourceMappingURL=MatcherEngine.js.map