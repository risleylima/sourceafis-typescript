// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import * as fs from 'fs';
import * as path from 'path';

export class PlatformCheck {
  private static requireNode(): void {
    const version = process.version;
    const match = version.match(/^v(\d+)\./);
    
    if (match) {
      const major = parseInt(match[1]);
      if (major < 16) {
        throw new Error(
          `SourceAFIS TypeScript requires Node.js 16 or higher. Currently running ${version}.`
        );
      }
    }
  }

  // Eager check
  static {
    PlatformCheck.requireNode();
  }

  // Called to trigger eager checks
  static run(): void {
    // Checks already ran in static initializer
  }

  // Load resource file
  static resource(filename: string): Buffer {
    try {
      const resourcePath = path.join(__dirname, '../../..', filename);
      if (!fs.existsSync(resourcePath)) {
        throw new Error(`SourceAFIS resource not found: ${filename}`);
      }
      return fs.readFileSync(resourcePath);
    } catch (error) {
      throw new Error(
        `Cannot read SourceAFIS resource: ${filename}. ${error}`
      );
    }
  }

  // Check if module exists
  static hasModule(name: string): boolean {
    try {
      require.resolve(name);
      return true;
    } catch {
      return false;
    }
  }
}

