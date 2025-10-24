// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { ThreadLocal } from './ThreadLocal';
import { CloseableScope } from './CloseableScope';
import { FingerprintTransparency } from './FingerprintTransparency';
import { CBORSerializer } from './CBORSerializer';
import { FingerprintCompatibility } from './FingerprintCompatibility';
import { ConsistentSkeleton } from './ConsistentSkeleton';
import { ConsistentHashEntry } from './ConsistentHashEntry';
import { ConsistentMinutiaPair } from './ConsistentMinutiaPair';
import { ConsistentPairingGraph } from './ConsistentPairingGraph';

/**
 * Simple no-op transparency implementation
 */
class NoTransparencyImpl extends FingerprintTransparency {
  accepts(_key: string): boolean {
    return false;
  }

  take(_key: string, _mime: string, _data: Buffer): void {
    // Noop
  }

  close(): void {
    // Noop
  }
}

/**
 * Transparency sink for logging fingerprint processing data
 * Equivalent to Java's TransparencySink
 */
export class TransparencySink implements CloseableScope {
  /*
   * Having transparency objects tied to current thread spares us of contaminating all classes with transparency APIs.
   * Transparency object is activated on the thread the moment it is created.
   * Having no explicit activation makes for a bit simpler API.
   */
  private static readonly threadLocal = new ThreadLocal<TransparencySink>();
  private outer: TransparencySink | undefined;
  private readonly transparency: FingerprintTransparency;
  private closed = false;

  constructor(transparency: FingerprintTransparency) {
    this.transparency = transparency;
    this.outer = TransparencySink.threadLocal.get();
    TransparencySink.threadLocal.set(this);
  }

  close(): void {
    /*
     * Tolerate double call to close().
     */
    if (!this.closed) {
      this.closed = true;
      if (this.outer) {
        TransparencySink.threadLocal.set(this.outer);
      } else {
        TransparencySink.threadLocal.remove();
      }
      /*
       * Drop reference to outer transparency object in case this instance is kept alive for too long.
       */
      this.outer = undefined;
    }
  }

  static current(): TransparencySink {
    const current = TransparencySink.threadLocal.get();
    if (current) {
      return current;
    }
    
    // Return a simple no-op sink to avoid infinite recursion
    return new TransparencySink(new NoTransparencyImpl());
  }

  private static readonly cbor = CBORSerializer;

  private cbor(data: any): Buffer {
    try {
      return TransparencySink.cbor.serialize(data);
    } catch (error) {
      throw new Error(`Failed to serialize data: ${error}`);
    }
  }

  /*
   * Use fast double-checked locking, because this could be called in tight loops.
   */
  private versionOffered = false;

  private logVersion(): void {
    if (!this.versionOffered) {
      this.versionOffered = true;
      if (this.transparency.accepts("version")) {
        const versionData = Buffer.from(FingerprintCompatibility.version(), 'utf8');
        this.transparency.take("version", "text/plain", versionData);
      }
    }
  }

  private logInternal(key: string, mime: string, supplier: () => Buffer): void {
    this.logVersion();
    if (this.transparency.accepts(key)) {
      this.transparency.take(key, mime, supplier());
    }
  }

  logWithSupplier(key: string, supplier: () => any): void {
    this.logInternal(key, "application/cbor", () => this.cbor(supplier()));
  }

  logData(key: string, data: any): void {
    this.logInternal(key, "application/cbor", () => this.cbor(data));
  }

  // Public method for backward compatibility
  log(key: string, data: any): void {
    this.logData(key, data);
  }

  logSkeleton(keyword: string, skeleton: any): void {
    this.logWithSupplier(skeleton.type.prefix + keyword, () => new ConsistentSkeleton(skeleton));
  }

  // https://sourceafis.machinezoo.com/transparency/edge-table
  logEdgeTable(edges: any[][]): void {
    this.logWithSupplier("edge-table", () => {
      const ConsistentEdgeTable = require('./ConsistentEdgeTable').ConsistentEdgeTable;
      return new ConsistentEdgeTable(edges);
    });
  }

  // https://sourceafis.machinezoo.com/transparency/edge-hash
  logEdgeHash(hash: Map<number, any[]>): void {
    this.logWithSupplier("edge-hash", () => {
      const entries: ConsistentHashEntry[] = [];
      const sortedKeys = Array.from(hash.keys()).sort((a, b) => a - b);
      
      for (const key of sortedKeys) {
        entries.push(new ConsistentHashEntry(key, hash.get(key) || []));
      }
      
      return entries;
    });
  }

  /*
   * Cache accepts() for matcher logs in volatile variables, because calling accepts() directly every time
   * could slow down matching perceptibly due to the high number of pairings per match.
   */
  private matcherOffered = false;
  private acceptsRootPairsFlag = false;
  private acceptsPairingFlag = false;
  private acceptsBestPairingFlag = false;
  private acceptsScoreFlag = false;
  private acceptsBestScoreFlag = false;
  private acceptsBestMatch = false;

  private offerMatcher(): void {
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

  // https://sourceafis.machinezoo.com/transparency/roots
  logRootPairs(count: number, roots: any[]): void {
    this.offerMatcher();
    if (this.acceptsRootPairsFlag) {
      this.logWithSupplier("roots", () => ConsistentMinutiaPair.roots(count, roots));
    }
  }

  /*
   * Expose fast method to check whether pairing should be logged, so that we can easily skip support edge logging.
   * Do the same for best score, so that we can skip reevaluation of the best pairing.
   */
  acceptsPairing(): boolean {
    this.offerMatcher();
    return this.acceptsPairingFlag;
  }

  acceptsBestPairing(): boolean {
    this.offerMatcher();
    return this.acceptsBestPairingFlag;
  }

  acceptsBestScore(): boolean {
    this.offerMatcher();
    return this.acceptsBestScoreFlag;
  }

  // https://sourceafis.machinezoo.com/transparency/pairing
  logPairing(pairing: any): void {
    this.offerMatcher();
    if (this.acceptsPairingFlag) {
      this.logData("pairing", new ConsistentPairingGraph(pairing));
    }
  }

  logBestPairing(pairing: any): void {
    this.offerMatcher();
    if (this.acceptsBestPairingFlag) {
      this.logData("best-pairing", new ConsistentPairingGraph(pairing));
    }
  }

  // https://sourceafis.machinezoo.com/transparency/score
  logScore(score: any): void {
    this.offerMatcher();
    if (this.acceptsScoreFlag) {
      this.logData("score", score);
    }
  }

  logBestScore(score: any): void {
    this.offerMatcher();
    if (this.acceptsBestScoreFlag) {
      this.logData("best-score", score);
    }
  }

  // https://sourceafis.machinezoo.com/transparency/best-match
  logBestMatch(nth: number): void {
    this.offerMatcher();
    if (this.acceptsBestMatch) {
      const data = Buffer.from(nth.toString(), 'utf8');
      this.transparency.take("best-match", "text/plain", data);
    }
  }
}

