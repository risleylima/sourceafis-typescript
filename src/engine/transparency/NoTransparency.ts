// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FingerprintTransparency } from './FingerprintTransparency';
import { TransparencySink } from './TransparencySink';

/**
 * Transparency logger que não faz nada (noop)
 * Usado como fallback para evitar verificações de null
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

export class NoTransparency {
  private static _SINK: TransparencySink;

  static get SINK(): TransparencySink {
    if (!NoTransparency._SINK) {
      const transparency = new NoTransparencyImpl();
      NoTransparency._SINK = TransparencySink.current();
      transparency.close();
    }
    return NoTransparency._SINK;
  }
}

