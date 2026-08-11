"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CBORSerializer = void 0;
class CBORSerializer {
    static serialize(data) {
        try {
            const json = JSON.stringify(data, null, 0);
            return Buffer.from(json, 'utf8');
        }
        catch (error) {
            throw new Error(`Failed to serialize data: ${error}`);
        }
    }
    static deserialize(buffer) {
        try {
            const json = buffer.toString('utf8');
            return JSON.parse(json);
        }
        catch (error) {
            throw new Error(`Failed to deserialize data: ${error}`);
        }
    }
    static canSerialize(data) {
        try {
            JSON.stringify(data);
            return true;
        }
        catch {
            return false;
        }
    }
}
exports.CBORSerializer = CBORSerializer;
//# sourceMappingURL=CBORSerializer.js.map