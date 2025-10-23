// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class DpiConverter {
  static decode(value: number, dpi: number): number {
    return Math.round(value / dpi * 500);
  }
}
