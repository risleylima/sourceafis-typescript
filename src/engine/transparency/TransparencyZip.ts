// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import * as fs from 'fs';
import archiver from 'archiver';
import { FingerprintTransparency } from './FingerprintTransparency';
import { TransparencyMimes } from './TransparencyMimes';

/**
 * Implementação de FingerprintTransparency que grava em arquivo ZIP
 */
export class TransparencyZip extends FingerprintTransparency {
  private archive: archiver.Archiver;
  private output: fs.WriteStream;
  private offset: number = 0;

  constructor(outputPath: string) {
    super();
    
    this.output = fs.createWriteStream(outputPath);
    this.archive = archiver('zip', { zlib: { level: 9 } });
    
    this.archive.pipe(this.output);
  }

  accepts(_key: string): boolean {
    return true; // Accept all transparency keys
  }

  take(key: string, mime: string, data: Buffer): void {
    this.offset++;
    
    const filename = `${String(this.offset).padStart(3, '0')}-${key}${TransparencyMimes.suffix(mime)}`;
    
    this.archive.append(data, { name: filename });
  }

  close(): void {
    this.archive.finalize();
  }
}

