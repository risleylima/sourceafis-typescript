// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Finger position on hands (POSITION).
 * Baseado em fingerprintio-java/Iso19794p2v2005Position.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2005#position
 */
export enum Iso19794p2v2005Position {
  /** Unknown position (code 0). */
  UNKNOWN = 0,
  /** Thumb on right hand (code 1). */
  RIGHT_THUMB = 1,
  /** Index finger on right hand (code 2). */
  RIGHT_INDEX = 2,
  /** Middle finger on right hand (code 3). */
  RIGHT_MIDDLE = 3,
  /** Ring finger on right hand (code 4). */
  RIGHT_RING = 4,
  /** Little finger on right hand (code 5). */
  RIGHT_LITTLE = 5,
  /** Thumb on left hand (code 6). */
  LEFT_THUMB = 6,
  /** Index finger on left hand (code 7). */
  LEFT_INDEX = 7,
  /** Middle finger on left hand (code 8). */
  LEFT_MIDDLE = 8,
  /** Ring finger on left hand (code 9). */
  LEFT_RING = 9,
  /** Little finger on left hand (code 10). */
  LEFT_LITTLE = 10
}

