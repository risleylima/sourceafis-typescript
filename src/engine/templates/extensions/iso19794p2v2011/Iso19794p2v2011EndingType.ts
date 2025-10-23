// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Ridge ending type (ENDINGTYPE).
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#endingtype
 */
export enum Iso19794p2v2011EndingType {
  /**
   * Ending minutiae are located at valley skeleton bifurcations.
   */
  VALLEY_SKELETON_BIFURCATION = 0,
  
  /**
   * Ending minutiae are located at ridge skeleton endpoints.
   */
  RIDGE_SKELETON_ENDPOINT = 1
}

