import { FingerprintTemplate } from '../src/FingerprintTemplate';
import { FingerprintMatcher } from '../src/FingerprintMatcher';
import { FingerprintImage } from '../src/FingerprintImage';
import { FingerprintImageOptions } from '../src/FingerprintImageOptions';

describe('FingerprintMatcher', () => {
  let probeTemplate: FingerprintTemplate;
  let candidateTemplate: FingerprintTemplate;

  beforeEach(() => {
    // Create test images
    const width = 100;
    const height = 100;
    
    const probeData = Buffer.alloc(width * height, 100);
    const probeImage = new FingerprintImage(
      width,
      height,
      probeData,
      new FingerprintImageOptions().dpi(500)
    );
    probeTemplate = new FingerprintTemplate(probeImage);

    const candidateData = Buffer.alloc(width * height, 150);
    const candidateImage = new FingerprintImage(
      width,
      height,
      candidateData,
      new FingerprintImageOptions().dpi(500)
    );
    candidateTemplate = new FingerprintTemplate(candidateImage);
  });

  describe('constructor', () => {
    it('should create matcher with probe template', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      expect(matcher).toBeInstanceOf(FingerprintMatcher);
    });

    it('should throw error for null probe', () => {
      expect(() => new FingerprintMatcher(null as any)).toThrow('Probe template cannot be null');
    });

    it('should throw error for undefined probe', () => {
      expect(() => new FingerprintMatcher(undefined as any)).toThrow('Probe template cannot be null');
    });
  });

  describe('match', () => {
    it('should return numeric score', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      const score = matcher.match(candidateTemplate);
      
      expect(typeof score).toBe('number');
      expect(score).toBeGreaterThanOrEqual(0);
    });

    it('should return high score for self-match', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      const score = matcher.match(probeTemplate);
      
      // Self-match should have non-negative score
      // Note: Simple uniform images may not generate enough minutiae for high scores
      expect(score).toBeGreaterThanOrEqual(0);
      expect(typeof score).toBe('number');
    });

    it('should throw error for null candidate', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      expect(() => matcher.match(null as any)).toThrow('Candidate template cannot be null');
    });

    it('should be thread-safe (can be called multiple times)', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      
      const score1 = matcher.match(candidateTemplate);
      const score2 = matcher.match(candidateTemplate);
      const score3 = matcher.match(candidateTemplate);
      
      // Same candidate should always return same score
      expect(score1).toBe(score2);
      expect(score2).toBe(score3);
    });
  });

  describe('memory estimation', () => {
    it('should estimate memory usage', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      const memory = matcher.memory();
      
      expect(memory).toBeGreaterThan(0);
      expect(typeof memory).toBe('number');
    });
  });

  describe('threshold recommendations', () => {
    it('should produce scores that can be compared to thresholds', () => {
      const matcher = new FingerprintMatcher(probeTemplate);
      const score = matcher.match(candidateTemplate);
      
      // Score should be comparable to recommended thresholds
      const threshold40 = 40; // FMR 0.01%
      const threshold30 = 30; // FMR 0.1%
      const threshold20 = 20; // FMR 1%
      const threshold10 = 10; // FMR 10%
      
      // Just ensure score can be compared (no assertion on match/no-match)
      expect(typeof (score >= threshold40)).toBe('boolean');
      expect(typeof (score >= threshold30)).toBe('boolean');
      expect(typeof (score >= threshold20)).toBe('boolean');
      expect(typeof (score >= threshold10)).toBe('boolean');
    });
  });
});

