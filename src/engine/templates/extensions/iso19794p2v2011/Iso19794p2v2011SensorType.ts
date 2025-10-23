// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Sensor technology (DEVTECH).
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#devtech
 */
export enum Iso19794p2v2011SensorType {
  /** Unknown (code 0) */
  UNKNOWN = 0,
  /** Optical / white light / total internal reflectance (code 1) */
  OPTICAL_WHITE_TIR = 1,
  /** Optical / white light / direct view on platen (code 2) */
  OPTICAL_WHITE_DIRECT = 2,
  /** Optical / white light / contactless (code 3) */
  OPTICAL_WHITE_CONTACTLESS = 3,
  /** Optical / monochromatic / visible / total internal reflectance (code 4) */
  OPTICAL_MONOCHROMATIC_VISIBLE_TIR = 4,
  /** Optical / monochromatic / visible / direct view on platen (code 5) */
  OPTICAL_MONOCHROMATIC_VISIBLE_DIRECT = 5,
  /** Optical / monochromatic / visible / contactless (code 6) */
  OPTICAL_MONOCHROMATIC_VISIBLE_CONTACTLESS = 6,
  /** Optical / monochromatic / infrared / total internal reflectance (code 7) */
  OPTICAL_MONOCHROMATIC_INFRARED_TIR = 7,
  /** Optical / monochromatic / infrared / direct view on platen (code 8) */
  OPTICAL_MONOCHROMATIC_INFRARED_DIRECT = 8,
  /** Optical / monochromatic / infrared / contactless (code 9) */
  OPTICAL_MONOCHROMATIC_INFRARED_CONTACTLESS = 9,
  /** Optical / multispectral / total internal reflectance (code 10) */
  OPTICAL_MULTISPECTRAL_TIR = 10,
  /** Optical / multispectral / direct view on platen (code 11) */
  OPTICAL_MULTISPECTRAL_DIRECT = 11,
  /** Optical / multispectral / contactless (code 12) */
  OPTICAL_MULTISPECTRAL_CONTACTLESS = 12,
  /** Electro luminescent (code 13) */
  ELECTRO_LUMINESCENT = 13,
  /** Semiconductor / capacitive (code 14) */
  CAPACITIVE = 14,
  /** Semiconductor / radio frequency (code 15) */
  RADIO_FREQUENCY = 15,
  /** Semiconductor / thermal (code 16) */
  THERMAL = 16,
  /** Pressure (code 17) */
  PRESSURE = 17,
  /** Ultrasound (code 18) */
  ULTRASOUND = 18,
  /** Mechanical (code 19) */
  MECHANICAL = 19,
  /** Glass fiber (code 20) */
  GLASS_FIBER = 20
}

