import { FeatureMinutia } from '../../src/engine/features/FeatureMinutia';
import { MinutiaType } from '../../src/engine/features/MinutiaType';
import { IntPoint } from '../../src/engine/primitives/IntPoint';

describe('FeatureMinutia', () => {
  describe('constructor', () => {
    it('should create minutia with all properties', () => {
      const position = new IntPoint(100, 200);
      const direction = Math.PI / 4; // 45 graus
      const type = MinutiaType.ENDING;
      
      const minutia = new FeatureMinutia(position, direction, type);
      
      expect(minutia.position.equals(position)).toBe(true);
      expect(minutia.position.x).toBe(100);
      expect(minutia.position.y).toBe(200);
      expect(minutia.direction).toBe(Math.PI / 4);
      expect(minutia.type).toBe(MinutiaType.ENDING);
    });
  });

  describe('minutia types', () => {
    it('should support ENDING type', () => {
      const minutia = new FeatureMinutia(
        new IntPoint(10, 20),
        0.0,
        MinutiaType.ENDING
      );
      
      expect(minutia.type).toBe(MinutiaType.ENDING);
    });

    it('should support BIFURCATION type', () => {
      const minutia = new FeatureMinutia(
        new IntPoint(10, 20),
        0.0,
        MinutiaType.BIFURCATION
      );
      
      expect(minutia.type).toBe(MinutiaType.BIFURCATION);
    });
  });

  describe('position handling', () => {
    it('should preserve position coordinates', () => {
      const testCases = [
        { x: 0, y: 0 },
        { x: 100, y: 200 },
        { x: 16383, y: 16383 }, // Max 14-bit value
      ];
      
      testCases.forEach(({ x, y }) => {
        const minutia = new FeatureMinutia(
          new IntPoint(x, y),
          0.0,
          MinutiaType.ENDING
        );
        
        expect(minutia.position.x).toBe(x);
        expect(minutia.position.y).toBe(y);
      });
    });
  });

  describe('direction handling', () => {
    it('should preserve direction angle', () => {
      const angles = [
        0.0,
        Math.PI / 4,
        Math.PI / 2,
        Math.PI,
        3 * Math.PI / 2,
        2 * Math.PI
      ];
      
      angles.forEach(angle => {
        const minutia = new FeatureMinutia(
          new IntPoint(100, 100),
          angle,
          MinutiaType.ENDING
        );
        
        expect(minutia.direction).toBe(angle);
      });
    });
  });
});

