// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class SkeletonType {
  static readonly RIDGES = new SkeletonType('ridges-');
  static readonly VALLEYS = new SkeletonType('valleys-');
  
  constructor(public readonly prefix: string) {}
}

