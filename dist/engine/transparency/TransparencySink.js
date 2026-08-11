"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransparencySink = void 0;
const ThreadLocal_1 = require("./ThreadLocal");
const FingerprintTransparency_1 = require("./FingerprintTransparency");
const CBORSerializer_1 = require("./CBORSerializer");
const FingerprintCompatibility_1 = require("./FingerprintCompatibility");
const ConsistentSkeleton_1 = require("./ConsistentSkeleton");
const ConsistentHashEntry_1 = require("./ConsistentHashEntry");
const ConsistentMinutiaPair_1 = require("./ConsistentMinutiaPair");
const ConsistentPairingGraph_1 = require("./ConsistentPairingGraph");
class NoTransparencyImpl extends FingerprintTransparency_1.FingerprintTransparency {
    accepts(_key) {
        return false;
    }
    take(_key, _mime, _data) {
    }
    close() {
    }
}
class TransparencySink {
    constructor(transparency) {
        this.closed = false;
        this.versionOffered = false;
        this.matcherOffered = false;
        this.acceptsRootPairsFlag = false;
        this.acceptsPairingFlag = false;
        this.acceptsBestPairingFlag = false;
        this.acceptsScoreFlag = false;
        this.acceptsBestScoreFlag = false;
        this.acceptsBestMatch = false;
        this.transparency = transparency;
        this.outer = TransparencySink.threadLocal.get();
        TransparencySink.threadLocal.set(this);
    }
    close() {
        if (!this.closed) {
            this.closed = true;
            if (this.outer) {
                TransparencySink.threadLocal.set(this.outer);
            }
            else {
                TransparencySink.threadLocal.remove();
            }
            this.outer = undefined;
        }
    }
    static current() {
        const current = TransparencySink.threadLocal.get();
        if (current) {
            return current;
        }
        return new TransparencySink(new NoTransparencyImpl());
    }
    cbor(data) {
        try {
            return TransparencySink.cbor.serialize(data);
        }
        catch (error) {
            throw new Error(`Failed to serialize data: ${error}`);
        }
    }
    logVersion() {
        if (!this.versionOffered) {
            this.versionOffered = true;
            if (this.transparency.accepts("version")) {
                const versionData = Buffer.from(FingerprintCompatibility_1.FingerprintCompatibility.version(), 'utf8');
                this.transparency.take("version", "text/plain", versionData);
            }
        }
    }
    logInternal(key, mime, supplier) {
        this.logVersion();
        if (this.transparency.accepts(key)) {
            this.transparency.take(key, mime, supplier());
        }
    }
    logWithSupplier(key, supplier) {
        this.logInternal(key, "application/cbor", () => this.cbor(supplier()));
    }
    logData(key, data) {
        this.logInternal(key, "application/cbor", () => this.cbor(data));
    }
    log(key, data) {
        this.logData(key, data);
    }
    logSkeleton(keyword, skeleton) {
        this.logWithSupplier(skeleton.type.prefix + keyword, () => new ConsistentSkeleton_1.ConsistentSkeleton(skeleton));
    }
    logEdgeTable(edges) {
        this.logWithSupplier("edge-table", () => {
            const ConsistentEdgeTable = require('./ConsistentEdgeTable').ConsistentEdgeTable;
            return new ConsistentEdgeTable(edges);
        });
    }
    logEdgeHash(hash) {
        this.logWithSupplier("edge-hash", () => {
            const entries = [];
            const sortedKeys = Array.from(hash.keys()).sort((a, b) => a - b);
            for (const key of sortedKeys) {
                entries.push(new ConsistentHashEntry_1.ConsistentHashEntry(key, hash.get(key) || []));
            }
            return entries;
        });
    }
    offerMatcher() {
        if (!this.matcherOffered) {
            this.acceptsRootPairsFlag = this.transparency.accepts("roots");
            this.acceptsPairingFlag = this.transparency.accepts("pairing");
            this.acceptsBestPairingFlag = this.transparency.accepts("best-pairing");
            this.acceptsScoreFlag = this.transparency.accepts("score");
            this.acceptsBestScoreFlag = this.transparency.accepts("best-score");
            this.acceptsBestMatch = this.transparency.accepts("best-match");
            this.matcherOffered = true;
        }
    }
    logRootPairs(count, roots) {
        this.offerMatcher();
        if (this.acceptsRootPairsFlag) {
            this.logWithSupplier("roots", () => ConsistentMinutiaPair_1.ConsistentMinutiaPair.roots(count, roots));
        }
    }
    acceptsPairing() {
        this.offerMatcher();
        return this.acceptsPairingFlag;
    }
    acceptsBestPairing() {
        this.offerMatcher();
        return this.acceptsBestPairingFlag;
    }
    acceptsBestScore() {
        this.offerMatcher();
        return this.acceptsBestScoreFlag;
    }
    logPairing(pairing) {
        this.offerMatcher();
        if (this.acceptsPairingFlag) {
            this.logData("pairing", new ConsistentPairingGraph_1.ConsistentPairingGraph(pairing));
        }
    }
    logBestPairing(pairing) {
        this.offerMatcher();
        if (this.acceptsBestPairingFlag) {
            this.logData("best-pairing", new ConsistentPairingGraph_1.ConsistentPairingGraph(pairing));
        }
    }
    logScore(score) {
        this.offerMatcher();
        if (this.acceptsScoreFlag) {
            this.logData("score", score);
        }
    }
    logBestScore(score) {
        this.offerMatcher();
        if (this.acceptsBestScoreFlag) {
            this.logData("best-score", score);
        }
    }
    logBestMatch(nth) {
        this.offerMatcher();
        if (this.acceptsBestMatch) {
            const data = Buffer.from(nth.toString(), 'utf8');
            this.transparency.take("best-match", "text/plain", data);
        }
    }
}
exports.TransparencySink = TransparencySink;
TransparencySink.threadLocal = new ThreadLocal_1.ThreadLocal();
TransparencySink.cbor = CBORSerializer_1.CBORSerializer;
//# sourceMappingURL=TransparencySink.js.map