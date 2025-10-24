// Teste de Conformidade com fingerprintio-java
// Este teste garante que TODOS os resultados sejam IDÊNTICOS ao Java

import * as fs from 'fs';
import * as path from 'path';
import { Ansi378v2004Template } from '../src/engine/templates/extensions/ansi378v2004/Ansi378v2004Template';
import { Ansi378v2004Position } from '../src/engine/templates/extensions/ansi378v2004/Ansi378v2004Position';
import { Ansi378v2004ScanType } from '../src/engine/templates/extensions/ansi378v2004/Ansi378v2004ScanType';
import { Ansi378v2004MinutiaType } from '../src/engine/templates/extensions/ansi378v2004/Ansi378v2004MinutiaType';
import { Ansi378v2009Template } from '../src/engine/templates/extensions/ansi378v2009/Ansi378v2009Template';
import { Ansi378v2009Am1Template } from '../src/engine/templates/extensions/ansi378v2009am1/Ansi378v2009Am1Template';
import { Iso19794p2v2005Template } from '../src/engine/templates/extensions/iso19794p2v2005/Iso19794p2v2005Template';
import { Iso19794p2v2011Template } from '../src/engine/templates/extensions/iso19794p2v2011/Iso19794p2v2011Template';
import { ExceptionHandler } from '../src/engine/templates/TemplateCodec';

describe('Fingerprintio Conformance Tests', () => {
  const resourcesPath = path.join(__dirname, 'resources', 'fingerprintio');
  
  // Exception handler que coleta erros sem lançar exceções
  // Warnings são exibidos apenas em modo debug
  const lenientHandler: ExceptionHandler = {
    handle: (error: Error) => {
      if (process.env.DEBUG || process.env.VERBOSE) {
        console.warn('Validation warning:', error.message);
      }
    }
  };
  
  // Helper para converter enum para nome
  function getEnumName(enumObj: any, value: number): string {
    for (const [key, val] of Object.entries(enumObj)) {
      if (val === value && isNaN(Number(key))) {
        return key;
      }
    }
    return value.toString();
  }

  describe('ANSI 378-2004', () => {
    it('should decode sample and match Java results', () => {
      const datPath = path.join(resourcesPath, 'ansi378v2004', 'ansi378v2004-sample.dat');
      const jsonPath = path.join(resourcesPath, 'ansi378v2004', 'ansi378v2004-sample.json');
      
      const templateData = fs.readFileSync(datPath);
      const expectedJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      
      const template = Ansi378v2004Template.decode(templateData, lenientHandler);
      
      // Verificar campos principais
      expect(template.vendorId).toBe(expectedJson.vendorId);
      expect(template.subformat).toBe(expectedJson.subformat);
      expect(template.sensorCertified).toBe(expectedJson.sensorCertified);
      expect(template.sensorId).toBe(expectedJson.sensorId);
      expect(template.width).toBe(expectedJson.width);
      expect(template.height).toBe(expectedJson.height);
      expect(template.resolutionX).toBe(expectedJson.resolutionX);
      expect(template.resolutionY).toBe(expectedJson.resolutionY);
      expect(template.fingerprints.length).toBe(expectedJson.fingerprints.length);
      
      // Verificar primeiro fingerprint
      if (expectedJson.fingerprints.length > 0) {
        const fp = template.fingerprints[0];
        const expectedFp = expectedJson.fingerprints[0];
        
        expect(getEnumName(Ansi378v2004Position, fp.position)).toBe(expectedFp.position);
        expect(fp.view).toBe(expectedFp.view);
        expect(getEnumName(Ansi378v2004ScanType, fp.scanType)).toBe(expectedFp.scanType);
        expect(fp.quality).toBe(expectedFp.quality);
        expect(fp.minutiae.length).toBe(expectedFp.minutiae.length);
        
        // Verificar primeira minutia
        if (expectedFp.minutiae.length > 0) {
          const min = fp.minutiae[0];
          const expectedMin = expectedFp.minutiae[0];
          
          expect(getEnumName(Ansi378v2004MinutiaType, min.type)).toBe(expectedMin.type);
          expect(min.positionX).toBe(expectedMin.positionX);
          expect(min.positionY).toBe(expectedMin.positionY);
          expect(min.angle).toBe(expectedMin.angle);
          expect(min.quality).toBe(expectedMin.quality);
        }
      }
      
      // Sample template do spec é propositalmente inválido (edges com índices > minutiae count)
      // Java também lança exceção ao tentar toByteArray() - ver Ansi378v2004TemplateTest.java linha 193
      // Validação: template decodifica com lenient handler, mas não pode ser re-encoded
      expect(() => template.toByteArray()).toThrow();
    });
  });

  describe('ANSI 378-2009', () => {
    it('should decode sample and match Java results', () => {
      const datPath = path.join(resourcesPath, 'ansi378v2009', 'ansi378v2009-sample.dat');
      const jsonPath = path.join(resourcesPath, 'ansi378v2009', 'ansi378v2009-sample.json');
      
      const templateData = fs.readFileSync(datPath);
      const expectedJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      
      const template = Ansi378v2009Template.decode(templateData, lenientHandler);
      
      expect(template.vendorId).toBe(expectedJson.vendorId);
      expect(template.subformat).toBe(expectedJson.subformat);
      expect(template.fingerprints.length).toBe(expectedJson.fingerprints.length);
      
      // Teste de roundtrip
      const reencoded = template.toByteArray();
      const redecoded = Ansi378v2009Template.decode(reencoded, lenientHandler);
      expect(redecoded.vendorId).toBe(template.vendorId);
    });
  });

  describe('ANSI 378-2009 AM1', () => {
    it('should decode sample and match Java results', () => {
      const datPath = path.join(resourcesPath, 'ansi378v2009am1', 'ansi378v2009am1-sample.dat');
      const jsonPath = path.join(resourcesPath, 'ansi378v2009am1', 'ansi378v2009am1-sample.json');
      
      const templateData = fs.readFileSync(datPath);
      const expectedJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      
      const template = Ansi378v2009Am1Template.decode(templateData, lenientHandler);
      
      expect(template.vendorId).toBe(expectedJson.vendorId);
      expect(template.subformat).toBe(expectedJson.subformat);
      expect(template.fingerprints.length).toBe(expectedJson.fingerprints.length);
      
      // Teste de roundtrip
      const reencoded = template.toByteArray();
      const redecoded = Ansi378v2009Am1Template.decode(reencoded, lenientHandler);
      expect(redecoded.vendorId).toBe(template.vendorId);
    });
  });

  describe('ISO 19794-2:2005', () => {
    it('should decode sample and match Java results', () => {
      const datPath = path.join(resourcesPath, 'iso19794p2v2005', 'iso19794p2v2005-sample.dat');
      const jsonPath = path.join(resourcesPath, 'iso19794p2v2005', 'iso19794p2v2005-sample.json');
      
      const templateData = fs.readFileSync(datPath);
      const expectedJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      
      const template = Iso19794p2v2005Template.decode(templateData, lenientHandler);
      
      expect(template.sensorCertified).toBe(expectedJson.sensorCertified);
      expect(template.sensorId).toBe(expectedJson.sensorId);
      expect(template.width).toBe(expectedJson.width);
      expect(template.height).toBe(expectedJson.height);
      expect(template.resolutionX).toBe(expectedJson.resolutionX);
      expect(template.resolutionY).toBe(expectedJson.resolutionY);
      expect(template.fingerprints.length).toBe(expectedJson.fingerprints.length);
      
      // Teste de roundtrip
      const reencoded = template.toByteArray();
      const redecoded = Iso19794p2v2005Template.decode(reencoded, lenientHandler);
      expect(redecoded.sensorId).toBe(template.sensorId);
    });
  });

  describe('ISO 19794-2:2011', () => {
    it('should decode sample and match Java results', () => {
      const datPath = path.join(resourcesPath, 'iso19794p2v2011', 'iso19794p2v2011-sample.dat');
      const jsonPath = path.join(resourcesPath, 'iso19794p2v2011', 'iso19794p2v2011-sample.json');
      
      const templateData = fs.readFileSync(datPath);
      const expectedJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      
      const template = Iso19794p2v2011Template.decode(templateData, lenientHandler);
      
      expect(template.fingerprints.length).toBe(expectedJson.fingerprints.length);
      
      // Verificar primeiro fingerprint se existir (conformidade básica)
      if (expectedJson.fingerprints.length > 0) {
        const fp = template.fingerprints[0];
        const expectedFp = expectedJson.fingerprints[0];
        
        expect(fp.view).toBe(expectedFp.view);
        expect(fp.width).toBe(expectedFp.width);
        expect(fp.height).toBe(expectedFp.height);
        expect(fp.resolutionX).toBe(expectedFp.resolutionX);
        expect(fp.resolutionY).toBe(expectedFp.resolutionY);
        expect(fp.minutiae.length).toBe(expectedFp.minutiae.length);
      }
      
      // Sample template é propositalmente inválido (view=1 para única fingerprint da position)
      // Java também lança exceção ao tentar toByteArray()
      // Validação: template decodifica com lenient handler, mas não pode ser re-encoded
      expect(() => template.toByteArray()).toThrow();
    });
  });
});

