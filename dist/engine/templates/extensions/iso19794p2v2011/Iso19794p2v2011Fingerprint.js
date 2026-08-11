"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Fingerprint = void 0;
const Iso19794p2v2011Position_1 = require("./Iso19794p2v2011Position");
const Iso19794p2v2011ScanType_1 = require("./Iso19794p2v2011ScanType");
const Iso19794p2v2011SensorType_1 = require("./Iso19794p2v2011SensorType");
const Iso19794p2v2011EndingType_1 = require("./Iso19794p2v2011EndingType");
const Iso19794p2v2011Minutia_1 = require("./Iso19794p2v2011Minutia");
const Iso19794p2v2011Extension_1 = require("./Iso19794p2v2011Extension");
const Iso19794p2v2011CountExtension_1 = require("./Iso19794p2v2011CountExtension");
const Iso19794p2v2011CoreDeltaExtension_1 = require("./Iso19794p2v2011CoreDeltaExtension");
const Iso19794p2v2011ZonalExtension_1 = require("./Iso19794p2v2011ZonalExtension");
const Iso19794p2v2011Certificate_1 = require("./Iso19794p2v2011Certificate");
const Iso19794p2v2011CertificationScheme_1 = require("./Iso19794p2v2011CertificationScheme");
const Iso19794p1v2011DateTime_1 = require("../iso19794p1v2011/Iso19794p1v2011DateTime");
const Iso19794p1v2011Sample_1 = require("../iso19794p1v2011/Iso19794p1v2011Sample");
const Iso19794p1v2011Certificate_1 = require("../iso19794p1v2011/Iso19794p1v2011Certificate");
class Iso19794p2v2011Fingerprint {
    constructor() {
        this.datetime = new Iso19794p1v2011DateTime_1.Iso19794p1v2011DateTime();
        this.sensorType = Iso19794p2v2011SensorType_1.Iso19794p2v2011SensorType.UNKNOWN;
        this.sensorVendor = 0;
        this.sensorId = 0;
        this.qrecords = [];
        this.certificates = [];
        this.position = Iso19794p2v2011Position_1.Iso19794p2v2011Position.UNKNOWN;
        this.view = 0;
        this.resolutionX = 197;
        this.resolutionY = 197;
        this.scanType = Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LIVE_PLAIN;
        this.width = 0;
        this.height = 0;
        this.endingType = Iso19794p2v2011EndingType_1.Iso19794p2v2011EndingType.VALLEY_SKELETON_BIFURCATION;
        this.minutiae = [];
        this.counts = null;
        this.coredelta = null;
        this.zones = null;
        this.extensions = [];
    }
    static fromSample(sample, handler) {
        const fp = new Iso19794p2v2011Fingerprint();
        fp.datetime = sample.datetime;
        if (sample.sensorType >= 0 && sample.sensorType < Object.keys(Iso19794p2v2011SensorType_1.Iso19794p2v2011SensorType).length / 2) {
            fp.sensorType = sample.sensorType;
        }
        else {
            handler.handle(new Error('Unrecognized sensor type.'));
            fp.sensorType = Iso19794p2v2011SensorType_1.Iso19794p2v2011SensorType.UNKNOWN;
        }
        fp.sensorVendor = sample.sensorVendor;
        fp.sensorId = sample.sensorId;
        fp.qrecords = sample.qrecords;
        fp.certificates = sample.certificates.map(c => {
            const cert = new Iso19794p2v2011Certificate_1.Iso19794p2v2011Certificate();
            cert.authority = c.authority;
            const schemes = [
                Iso19794p2v2011CertificationScheme_1.Iso19794p2v2011CertificationScheme.IMAGE_QUALITY_FOR_AFIS,
                Iso19794p2v2011CertificationScheme_1.Iso19794p2v2011CertificationScheme.IMAGE_QUALITY_FOR_VERIFICATION,
                Iso19794p2v2011CertificationScheme_1.Iso19794p2v2011CertificationScheme.OPTICAL_SENSOR_REQUIREMENTS
            ];
            const foundScheme = schemes.find(s => s === c.scheme);
            if (foundScheme !== undefined) {
                cert.scheme = foundScheme;
            }
            else {
                handler.handle(new Error('Unrecognized certification scheme.'));
                cert.scheme = Iso19794p2v2011CertificationScheme_1.Iso19794p2v2011CertificationScheme.IMAGE_QUALITY_FOR_AFIS;
            }
            return cert;
        });
        try {
            let offset = 0;
            const data = sample.data;
            const positionCode = data.readUInt8(offset);
            offset += 1;
            const positions = Object.values(Iso19794p2v2011Position_1.Iso19794p2v2011Position).filter(v => typeof v === 'number');
            if (positions.includes(positionCode)) {
                fp.position = positionCode;
            }
            else {
                handler.handle(new Error('Unrecognized finger position code.'));
                fp.position = Iso19794p2v2011Position_1.Iso19794p2v2011Position.UNKNOWN;
            }
            fp.view = data.readUInt8(offset);
            offset += 1;
            fp.resolutionX = data.readUInt16BE(offset);
            offset += 2;
            fp.resolutionY = data.readUInt16BE(offset);
            offset += 2;
            const scanTypeCode = data.readUInt8(offset);
            offset += 1;
            const scanTypes = [
                { code: 0, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LIVE_PLAIN },
                { code: 1, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LIVE_ROLLED },
                { code: 2, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.NONLIVE_PLAIN },
                { code: 3, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.NONLIVE_ROLLED },
                { code: 4, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LATENT_IMPRESSION },
                { code: 5, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LATENT_TRACING },
                { code: 6, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LATENT_PHOTO },
                { code: 7, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LATENT_LIFT },
                { code: 8, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.SWIPE },
                { code: 9, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.VERTICAL_ROLL },
                { code: 24, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.LIVE_CONTACTLESS },
                { code: 28, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.OTHER },
                { code: 29, type: Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.UNKNOWN }
            ];
            const foundScanType = scanTypes.find(st => st.code === scanTypeCode);
            if (foundScanType) {
                fp.scanType = foundScanType.type;
            }
            else {
                handler.handle(new Error('Unrecognized sensor type code.'));
                fp.scanType = Iso19794p2v2011ScanType_1.Iso19794p2v2011ScanType.UNKNOWN;
            }
            fp.width = data.readUInt16BE(offset);
            offset += 2;
            fp.height = data.readUInt16BE(offset);
            offset += 2;
            const flags = data.readUInt8(offset);
            offset += 1;
            const minBytes = flags >> 4;
            if (minBytes !== 5 && minBytes !== 6) {
                handler.handle(new Error('Minutia record size must be either 5 or 6 bytes.'));
            }
            const withQuality = minBytes === 6;
            const endingTypeCode = flags & 0x0F;
            if (endingTypeCode >= 0 && endingTypeCode < Object.keys(Iso19794p2v2011EndingType_1.Iso19794p2v2011EndingType).length / 2) {
                fp.endingType = endingTypeCode;
            }
            else {
                handler.handle(new Error('Unrecognized ridge ending type code.'));
                fp.endingType = Iso19794p2v2011EndingType_1.Iso19794p2v2011EndingType.VALLEY_SKELETON_BIFURCATION;
            }
            const count = data.readUInt8(offset);
            offset += 1;
            for (let i = 0; i < count; i++) {
                const posXByte = data.readUInt16BE(offset);
                const minutia = new Iso19794p2v2011Minutia_1.Iso19794p2v2011Minutia();
                minutia.type = (posXByte >> 14);
                minutia.positionX = posXByte & 0x3FFF;
                offset += 2;
                minutia.positionY = data.readUInt16BE(offset);
                offset += 2;
                minutia.angle = data.readUInt8(offset);
                offset += 1;
                if (withQuality) {
                    minutia.quality = data.readUInt8(offset);
                    offset += 1;
                }
                fp.minutiae.push(minutia);
            }
            const totalBytes = data.readUInt16BE(offset);
            offset += 2;
            let readBytes = 0;
            while (readBytes < totalBytes) {
                const { extension, newOffset } = Iso19794p2v2011Extension_1.Iso19794p2v2011Extension.read(data, offset);
                readBytes += extension.measure();
                if (extension.type === Iso19794p2v2011CountExtension_1.Iso19794p2v2011CountExtension.IDENTIFIER) {
                    try {
                        fp.counts = Iso19794p2v2011CountExtension_1.Iso19794p2v2011CountExtension.fromExtension(extension.data);
                    }
                    catch (error) {
                        handler.handle(new Error('Unable to decode ridge count extension.'));
                        fp.extensions.push(extension);
                    }
                }
                else if (extension.type === Iso19794p2v2011CoreDeltaExtension_1.Iso19794p2v2011CoreDeltaExtension.IDENTIFIER) {
                    try {
                        fp.coredelta = Iso19794p2v2011CoreDeltaExtension_1.Iso19794p2v2011CoreDeltaExtension.fromExtension(extension.data);
                    }
                    catch (error) {
                        handler.handle(new Error('Unable to decode core/delta extension.'));
                        fp.extensions.push(extension);
                    }
                }
                else if (extension.type === Iso19794p2v2011ZonalExtension_1.Iso19794p2v2011ZonalExtension.IDENTIFIER) {
                    try {
                        fp.zones = Iso19794p2v2011ZonalExtension_1.Iso19794p2v2011ZonalExtension.fromExtension(extension.data, fp.width, fp.height);
                    }
                    catch (error) {
                        handler.handle(new Error('Unable to decode zonal quality extension.'));
                        fp.extensions.push(extension);
                    }
                }
                else {
                    fp.extensions.push(extension);
                }
                offset = newOffset;
            }
            if (readBytes !== totalBytes) {
                handler.handle(new Error('Total length of extension data does not match the sum of extension block lengths.'));
            }
            if (offset !== data.length) {
                handler.handle(new Error("Fingerprint length field value doesn't match natural end of the fingerprint."));
            }
        }
        catch (error) {
            handler.handle(new Error('Unexpected end of fingerprint block.'));
        }
        return fp;
    }
    toSample() {
        const sample = new Iso19794p1v2011Sample_1.Iso19794p1v2011Sample();
        sample.datetime = this.datetime;
        sample.sensorType = this.sensorType;
        sample.sensorVendor = this.sensorVendor;
        sample.sensorId = this.sensorId;
        sample.qrecords = this.qrecords;
        sample.certificates = this.certificates.map(c => {
            const cert = new Iso19794p1v2011Certificate_1.Iso19794p1v2011Certificate();
            cert.authority = c.authority;
            cert.scheme = c.scheme;
            return cert;
        });
        const buffers = [];
        buffers.push(Buffer.from([this.position]));
        buffers.push(Buffer.from([this.view]));
        const resXBuf = Buffer.alloc(2);
        resXBuf.writeUInt16BE(this.resolutionX, 0);
        buffers.push(resXBuf);
        const resYBuf = Buffer.alloc(2);
        resYBuf.writeUInt16BE(this.resolutionY, 0);
        buffers.push(resYBuf);
        buffers.push(Buffer.from([this.scanType]));
        const widthBuf = Buffer.alloc(2);
        widthBuf.writeUInt16BE(this.width, 0);
        buffers.push(widthBuf);
        const heightBuf = Buffer.alloc(2);
        heightBuf.writeUInt16BE(this.height, 0);
        buffers.push(heightBuf);
        const hasMinutiaQuality = this.minutiae.some(m => m.quality !== 254);
        const flags = ((hasMinutiaQuality ? 6 : 5) << 4) | this.endingType;
        buffers.push(Buffer.from([flags]));
        buffers.push(Buffer.from([this.minutiae.length]));
        for (const minutia of this.minutiae) {
            const minBuf = Buffer.alloc(hasMinutiaQuality ? 6 : 5);
            minBuf.writeUInt16BE((minutia.type << 14) | minutia.positionX, 0);
            minBuf.writeUInt16BE(minutia.positionY, 2);
            minBuf.writeUInt8(minutia.angle, 4);
            if (hasMinutiaQuality) {
                minBuf.writeUInt8(minutia.quality, 5);
            }
            buffers.push(minBuf);
        }
        const extBytes = this.extensionBytes();
        const extBytesBuf = Buffer.alloc(2);
        extBytesBuf.writeUInt16BE(extBytes, 0);
        buffers.push(extBytesBuf);
        if (this.counts) {
            buffers.push(this.counts.toExtension().write());
        }
        if (this.coredelta) {
            buffers.push(this.coredelta.toExtension().write());
        }
        if (this.zones) {
            buffers.push(this.zones.toExtension().write());
        }
        for (const extension of this.extensions) {
            buffers.push(extension.write());
        }
        sample.data = Buffer.concat(buffers);
        return sample;
    }
    extensionBytes() {
        let bytes = 0;
        for (const extension of this.extensions) {
            bytes += extension.measure();
        }
        if (this.counts) {
            bytes += this.counts.measure();
        }
        if (this.coredelta) {
            bytes += this.coredelta.measure();
        }
        if (this.zones) {
            bytes += this.zones.measure();
        }
        return bytes;
    }
    validate() {
        if (this.sensorType === null || this.sensorType === undefined) {
            throw new Error('Sensor type must be non-null (even if unknown).');
        }
        if (this.sensorVendor < 0 || this.sensorVendor > 0xFFFF) {
            throw new Error('Sensor vendor ID must be an unsigned 16-bit number.');
        }
        if (this.sensorId < 0 || this.sensorId > 0xFFFF) {
            throw new Error('Sensor ID must be an unsigned 16-bit number.');
        }
        if (this.position === null || this.position === undefined) {
            throw new Error('Finger position must be non-null.');
        }
        if (this.view < 0 || this.view > 15) {
            throw new Error('View offset must be an unsigned 4-bit number.');
        }
        if (this.resolutionX === 0 || this.resolutionX > 0xFFFF) {
            throw new Error('Horizontal pixel density must be a non-zero unsigned 16-bit number.');
        }
        if (this.resolutionX < 99) {
            throw new Error('Horizontal pixel density must be at least 99 (DPI 250+).');
        }
        if (this.resolutionY === 0 || this.resolutionY > 0xFFFF) {
            throw new Error('Vertical pixel density must be a non-zero unsigned 16-bit number.');
        }
        if (this.resolutionY < 99) {
            throw new Error('Vertical pixel density must be at least 99 (DPI 250+).');
        }
        if (this.scanType === null || this.scanType === undefined) {
            throw new Error('Scan type must be non-null.');
        }
        if (this.width === 0 || this.width > 0x3FFF) {
            throw new Error('Image width must be a non-zero unsigned 14-bit number.');
        }
        if (this.height === 0 || this.height > 0x3FFF) {
            throw new Error('Image height must be a non-zero unsigned 14-bit number.');
        }
        if (this.endingType === null || this.endingType === undefined) {
            throw new Error('Ridge ending type must be non-null.');
        }
        if (this.minutiae.length === 0 || this.minutiae.length > 255) {
            throw new Error('Minutia count must be in range 1 through 255.');
        }
        for (const minutia of this.minutiae) {
            minutia.validate(this.width, this.height);
        }
        if (this.counts) {
            this.counts.validate(this.minutiae.length);
        }
        if (this.coredelta) {
            this.coredelta.validate(this.width, this.height);
        }
        if (this.zones) {
            this.zones.validate(this.width, this.height);
        }
        for (const extension of this.extensions) {
            extension.validate();
        }
        if (this.extensionBytes() > 0xFFFF) {
            throw new Error('Total size of all extension blocks must a 16-bit number.');
        }
    }
}
exports.Iso19794p2v2011Fingerprint = Iso19794p2v2011Fingerprint;
//# sourceMappingURL=Iso19794p2v2011Fingerprint.js.map