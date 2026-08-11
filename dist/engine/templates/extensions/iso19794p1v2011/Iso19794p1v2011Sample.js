"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p1v2011Sample = void 0;
const Iso19794p1v2011DateTime_1 = require("./Iso19794p1v2011DateTime");
const Iso19794p1v2011Quality_1 = require("./Iso19794p1v2011Quality");
const Iso19794p1v2011Certificate_1 = require("./Iso19794p1v2011Certificate");
const common_1 = require("../../common");
class Iso19794p1v2011Sample {
    constructor() {
        this.datetime = new Iso19794p1v2011DateTime_1.Iso19794p1v2011DateTime();
        this.sensorType = 0;
        this.sensorVendor = common_1.IbiaOrganizations.UNKNOWN;
        this.sensorId = 0;
        this.qrecords = [];
        this.certificates = [];
        this.data = Buffer.alloc(0);
    }
    static read(template, offset, handler, format, hasCertificates) {
        const sample = new Iso19794p1v2011Sample();
        const length = template.readUInt32BE(offset);
        offset += 4;
        if (length < 14) {
            handler.handle(new Error('Length of biometric sample must be at least 14 bytes.'));
        }
        const remaining = template.length - offset - (length - 4);
        const { datetime, newOffset: dateOffset } = Iso19794p1v2011DateTime_1.Iso19794p1v2011DateTime.read(template, offset);
        sample.datetime = datetime;
        offset = dateOffset;
        sample.sensorType = template.readUInt8(offset);
        offset += 1;
        if (format.hasSensorVendor) {
            sample.sensorVendor = template.readUInt16BE(offset);
            offset += 2;
        }
        if (format.hasSensorId) {
            sample.sensorId = template.readUInt16BE(offset);
            offset += 2;
        }
        if (format.hasQuality) {
            const qcount = template.readUInt8(offset);
            offset += 1;
            for (let i = 0; i < qcount; i++) {
                const { quality, newOffset: qOffset } = Iso19794p1v2011Quality_1.Iso19794p1v2011Quality.read(template, offset);
                sample.qrecords.push(quality);
                offset = qOffset;
            }
        }
        if (hasCertificates) {
            const certCount = template.readUInt8(offset);
            offset += 1;
            for (let i = 0; i < certCount; i++) {
                const { certificate, newOffset: certOffset } = Iso19794p1v2011Certificate_1.Iso19794p1v2011Certificate.read(template, offset);
                sample.certificates.push(certificate);
                offset = certOffset;
            }
        }
        const availableBytes = template.length - offset;
        if (availableBytes < remaining) {
            handler.handle(new Error('Sample length in bytes is not large enough to accommodate sample header.'));
        }
        const dataLength = availableBytes - remaining;
        sample.data = template.slice(offset, offset + dataLength);
        offset += dataLength;
        return { sample, newOffset: offset };
    }
    write(format) {
        const buffers = [];
        const lengthBuffer = Buffer.alloc(4);
        lengthBuffer.writeUInt32BE(this.measure(format), 0);
        buffers.push(lengthBuffer);
        buffers.push(this.datetime.write());
        buffers.push(Buffer.from([this.sensorType]));
        if (format.hasSensorVendor) {
            const vendorBuffer = Buffer.alloc(2);
            vendorBuffer.writeUInt16BE(this.sensorVendor, 0);
            buffers.push(vendorBuffer);
        }
        if (format.hasSensorId) {
            const idBuffer = Buffer.alloc(2);
            idBuffer.writeUInt16BE(this.sensorId, 0);
            buffers.push(idBuffer);
        }
        if (format.hasQuality) {
            buffers.push(Buffer.from([this.qrecords.length]));
            for (const quality of this.qrecords) {
                buffers.push(quality.write());
            }
        }
        if (format.hasCertificates) {
            buffers.push(Buffer.from([this.certificates.length]));
            for (const certificate of this.certificates) {
                buffers.push(certificate.write());
            }
        }
        buffers.push(this.data);
        return Buffer.concat(buffers);
    }
    measure(format) {
        let length = 14;
        if (format.hasSensorVendor) {
            length += 2;
        }
        if (format.hasSensorId) {
            length += 2;
        }
        if (format.hasQuality) {
            length += 1;
            length += 5 * this.qrecords.length;
        }
        if (format.hasCertificates) {
            length += 1;
            length += 3 * this.certificates.length;
        }
        length += this.data.length;
        return length;
    }
    validate(format) {
        if (!this.datetime) {
            throw new Error('Timestamp must be non-null (even if filled with defaults).');
        }
        this.datetime.validate();
        if (this.sensorVendor < 0 || this.sensorVendor > 0xFFFF) {
            throw new Error('Sensor vendor must be a 16-bit unsigned number.');
        }
        if (!format.hasSensorVendor) {
            if (this.sensorVendor !== 0) {
                throw new Error('Modality-specific format does not have sensor vendor field.');
            }
        }
        if (this.sensorId < 0 || this.sensorId > 0xFFFF) {
            throw new Error('Sensor ID must be a 16-bit unsigned number.');
        }
        if (!format.hasSensorId) {
            if (this.sensorId !== 0) {
                throw new Error('Modality-specific format does not have sensor ID field.');
            }
        }
        if (!this.qrecords) {
            throw new Error('List of quality records must be non-null.');
        }
        for (const quality of this.qrecords) {
            quality.validate();
        }
        if (!format.hasQuality && this.qrecords.length > 0) {
            throw new Error('Modality-specific format does not have quality record fields.');
        }
        if (!this.certificates) {
            throw new Error('List of certificates must be non-null.');
        }
        for (const certificate of this.certificates) {
            certificate.validate();
        }
        if (!format.hasCertificates && this.certificates.length > 0) {
            throw new Error('Modality-specific format does not have certificate records.');
        }
        if (!this.data) {
            throw new Error('Biometric data of the sample must be non-null.');
        }
    }
}
exports.Iso19794p1v2011Sample = Iso19794p1v2011Sample;
//# sourceMappingURL=Iso19794p1v2011Sample.js.map