// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class Doubles {
  static sq(value: number): number {
    return value * value;
  }

  static interpolate(start: number, end: number, position: number): number;
  static interpolate(
    bottomleft: number,
    bottomright: number,
    topleft: number,
    topright: number,
    x: number,
    y: number
  ): number;
  static interpolate(...args: number[]): number {
    if (args.length === 3) {
      const [start, end, position] = args;
      return start + position * (end - start);
    } else if (args.length === 6) {
      const [bottomleft, bottomright, topleft, topright, x, y] = args;
      const left = Doubles.interpolate(topleft, bottomleft, y);
      const right = Doubles.interpolate(topright, bottomright, y);
      return Doubles.interpolate(left, right, x);
    }
    throw new Error('Invalid number of arguments');
  }

  static interpolateExponential(start: number, end: number, position: number): number {
    return Math.pow(end / start, position) * start;
  }
}
