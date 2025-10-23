import { FingerprintTemplate } from '../src/FingerprintTemplate';
import { FingerprintImage } from '../src/FingerprintImage';
import { FingerprintImageOptions } from '../src/FingerprintImageOptions';
import { FingerprintImageTest } from './FingerprintImage.test';

describe('FingerprintTemplate', () => {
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

