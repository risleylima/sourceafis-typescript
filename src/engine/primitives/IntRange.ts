// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class IntRange {
  static readonly ZERO = new IntRange(0, 0);
  
  constructor(
    public readonly start: number,
    public readonly end: number
  ) {}

  length(): number {
    return this.end - this.start;
  }
}
