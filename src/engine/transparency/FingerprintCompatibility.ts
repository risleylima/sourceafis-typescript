// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Fingerprint compatibility utilities
 * Equivalent to Java's FingerprintCompatibility
 */
export class FingerprintCompatibility {
  /**
   * Get the current version string
   */
  static version(): string {
    return "1.0.0-typescript";
  }

  /**
   * Check if version is compatible
   */
  static isCompatible(version: string): boolean {
    // Simple version check for now
    return version.startsWith("1.0.0");
  }

  /**
   * Get version info
   */
  static getVersionInfo(): { version: string; platform: string; nodeVersion: string } {
    return {
      version: this.version(),
      platform: process.platform,
      nodeVersion: process.version
    };
  }
}
