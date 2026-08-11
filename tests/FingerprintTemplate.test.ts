import { FingerprintTemplate } from '../src/FingerprintTemplate';
import { FingerprintImage } from '../src/FingerprintImage';
import { FingerprintImageOptions } from '../src/FingerprintImageOptions';
import { FingerprintMatcher } from '../src/FingerprintMatcher';
import { FingerprintImageTest } from './FingerprintImage.test';
import { FeatureTemplate } from '../src/engine/templates/FeatureTemplate';
import { SearchTemplate } from '../src/engine/templates/SearchTemplate';
import { FeatureMinutia } from '../src/engine/features/FeatureMinutia';
import { MinutiaType } from '../src/engine/features/MinutiaType';
import { IntPoint } from '../src/engine/primitives/IntPoint';
import { FloatAngle } from '../src/engine/primitives/FloatAngle';
import { DoubleMatrix } from '../src/engine/primitives/DoubleMatrix';
import { ImageResizer } from '../src/engine/extractor/ImageResizer';

/** Deterministic PRNG for reproducible randomScaleMatch */
class SeededRandom {
  private state: number;
  constructor(seed: number) {
    this.state = seed >>> 0;
  }
  private next(): number {
    this.state = (Math.imul(1664525, this.state) + 1013904223) >>> 0;
    return this.state;
  }
  nextInt(bound: number): number {
    if (bound <= 0) throw new Error('bound must be positive');
    return this.next() % bound;
  }
  nextDouble(): number {
    return this.next() / 0x100000000;
  }
}

function clip(input: DoubleMatrix, top: number, right: number, bottom: number, left: number): DoubleMatrix {
  const output = new DoubleMatrix(input.width - left - right, input.height - top - bottom);
  for (let y = 0; y < output.height; ++y) {
    for (let x = 0; x < output.width; ++x) {
      output.set(x, y, input.get(left + x, top + y));
    }
  }
  return output;
}

function encodeImage(matrix: DoubleMatrix): Buffer {
  const bmp = require('bmp-js');
  const data = Buffer.alloc(matrix.width * matrix.height * 4);
  for (let y = 0; y < matrix.height; ++y) {
    for (let x = 0; x < matrix.width; ++x) {
      const color = Math.round(255 * (1 - matrix.get(x, y)));
      const offset = (y * matrix.width + x) * 4;
      data[offset] = color;     // B
      data[offset + 1] = color; // G
      data[offset + 2] = color; // R
      data[offset + 3] = 255;   // A
    }
  }
  return bmp.encode({ data, width: matrix.width, height: matrix.height }).data as Buffer;
}

describe('FingerprintTemplate', () => {
  describe('constructor', () => {
    it('should create template from probe image', () => {
      const template = FingerprintTemplateTest.probe();
      expect(template).toBeInstanceOf(FingerprintTemplate);
      expect(template.inner.minutiae.length).toBeGreaterThan(0);
    });
  });

  describe('roundTripSerialization', () => {
    it('should roundtrip FeatureTemplate minutiae via CBOR', () => {
      const mt = new FeatureTemplate(
        new IntPoint(800, 600),
        [
          new FeatureMinutia(new IntPoint(100, 200), FloatAngle.PI, MinutiaType.BIFURCATION),
          new FeatureMinutia(new IntPoint(300, 400), FloatAngle.HALF_PI, MinutiaType.ENDING),
        ]
      );
      let t = new FingerprintTemplate(new SearchTemplate(mt));
      t = new FingerprintTemplate(t.toByteArray());
      expect(t.inner.minutiae.length).toBe(2);
      const a = t.inner.minutiae[0];
      const b = t.inner.minutiae[1];
      expect(a.x).toBe(100);
      expect(a.y).toBe(200);
      expect(a.direction).toBeCloseTo(Math.PI, 7);
      expect(a.type).toBe(MinutiaType.BIFURCATION);
      expect(b.x).toBe(300);
      expect(b.y).toBe(400);
      expect(b.direction).toBeCloseTo(0.5 * Math.PI, 7);
      expect(b.type).toBe(MinutiaType.ENDING);
    });
  });

  describe('randomScaleMatch', () => {
    it('should match cropped and DPI-scaled candidates', () => {
      const matcher = new FingerprintMatcher(FingerprintTemplateTest.probe());
      const original = FingerprintImageTest.matching().matrix;
      const clipX = Math.floor(original.width / 10);
      const clipY = Math.floor(original.height / 10);
      const random = new SeededRandom(0);
      for (let i = 0; i < 10; ++i) {
        const clipped = clip(
          original,
          random.nextInt(clipY),
          random.nextInt(clipX),
          random.nextInt(clipY),
          random.nextInt(clipX)
        );
        const dpi = 500 + 2 * (random.nextDouble() - 0.5) * 200;
        const scaled = ImageResizer.resize(clipped, 500 * 1 / (dpi / 500));
        const reencoded = encodeImage(scaled);
        const candidate = new FingerprintTemplate(
          new FingerprintImage(reencoded, new FingerprintImageOptions().dpi(dpi))
        );
        const score = matcher.match(candidate);
        expect(score).toBeGreaterThanOrEqual(40);
      }
    }, 180000);
  });

  describe('serialization', () => {
    it('should serialize and deserialize template', () => {
      // Create a simple test image (100x100 black image)
      const width = 100;
      const height = 100;
      const imageData = Buffer.alloc(width * height, 0);
      
      const image = new FingerprintImage(
        width,
        height,
        imageData,
        new FingerprintImageOptions().dpi(500)
      );
      
      const template = new FingerprintTemplate(image);
      const serialized = template.toByteArray();
      
      expect(serialized).toBeInstanceOf(Buffer);
      expect(serialized.length).toBeGreaterThan(0);
      
      // Deserialize
      const deserialized = new FingerprintTemplate(serialized);
      expect(deserialized).toBeInstanceOf(FingerprintTemplate);
    });

    it('should maintain template data after roundtrip', () => {
      const width = 100;
      const height = 100;
      const imageData = Buffer.alloc(width * height, 128); // Gray image
      
      const image = new FingerprintImage(
        width,
        height,
        imageData,
        new FingerprintImageOptions().dpi(500)
      );
      
      const original = new FingerprintTemplate(image);
      const serialized = original.toByteArray();
      const restored = new FingerprintTemplate(serialized);
      
      // Both should serialize to the same data
      const reserialized = restored.toByteArray();
      expect(reserialized.equals(serialized)).toBe(true);
    });
  });

  describe('memory estimation', () => {
    it('should estimate memory usage', () => {
      const width = 100;
      const height = 100;
      const imageData = Buffer.alloc(width * height, 0);
      
      const image = new FingerprintImage(
        width,
        height,
        imageData,
        new FingerprintImageOptions().dpi(500)
      );
      
      const template = new FingerprintTemplate(image);
      const memory = template.memory();
      
      expect(memory).toBeGreaterThan(0);
      expect(typeof memory).toBe('number');
    });
  });

  describe('error handling', () => {
    it('should throw error for invalid serialized data', () => {
      const invalidData = Buffer.from([0x00, 0x01, 0x02]);
      expect(() => new FingerprintTemplate(invalidData)).toThrow();
    });

    it('should throw error for empty buffer', () => {
      const emptyData = Buffer.alloc(0);
      expect(() => new FingerprintTemplate(emptyData)).toThrow();
    });
  });
});

// Helpers exportados para outros testes (equivalente a FingerprintTemplateTest.java)
export class FingerprintTemplateTest {
  static probe(): FingerprintTemplate {
    return new FingerprintTemplate(FingerprintImageTest.probe());
  }

  static matching(): FingerprintTemplate {
    return new FingerprintTemplate(FingerprintImageTest.matching());
  }

  static nonmatching(): FingerprintTemplate {
    return new FingerprintTemplate(FingerprintImageTest.nonmatching());
  }

  static probeGray(): FingerprintTemplate {
    return new FingerprintTemplate(FingerprintImageTest.probeGray());
  }

  static matchingGray(): FingerprintTemplate {
    return new FingerprintTemplate(FingerprintImageTest.matchingGray());
  }

  static nonmatchingGray(): FingerprintTemplate {
    return new FingerprintTemplate(FingerprintImageTest.nonmatchingGray());
  }
}

