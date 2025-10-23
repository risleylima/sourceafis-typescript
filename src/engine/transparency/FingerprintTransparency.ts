// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Base class for fingerprint transparency logging
 * Equivalent to Java's FingerprintTransparency
 */
export abstract class FingerprintTransparency {
  /**
   * Check if this transparency logger accepts the given key
   */
  abstract accepts(key: string): boolean;

  /**
   * Take data for logging
   */
  abstract take(key: string, mime: string, data: Buffer): void;

  /**
   * Close the transparency logger
   */
  abstract close(): void;
}
