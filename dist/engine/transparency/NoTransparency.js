"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoTransparency = void 0;
const FingerprintTransparency_1 = require("./FingerprintTransparency");
const TransparencySink_1 = require("./TransparencySink");
class NoTransparencyImpl extends FingerprintTransparency_1.FingerprintTransparency {
    accepts(_key) {
        return false;
    }
    take(_key, _mime, _data) {
    }
    close() {
    }
}
class NoTransparency {
    static get SINK() {
        if (!NoTransparency._SINK) {
            const transparency = new NoTransparencyImpl();
            NoTransparency._SINK = TransparencySink_1.TransparencySink.current();
            transparency.close();
        }
        return NoTransparency._SINK;
    }
}
exports.NoTransparency = NoTransparency;
//# sourceMappingURL=NoTransparency.js.map