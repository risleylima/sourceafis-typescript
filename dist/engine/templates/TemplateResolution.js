"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateResolution = void 0;
const IntPoint_1 = require("../primitives/IntPoint");
const DpiConverter_1 = require("../primitives/DpiConverter");
class TemplateResolution {
    decode(x, y) {
        return new IntPoint_1.IntPoint(DpiConverter_1.DpiConverter.decode(x, this.dpiX), DpiConverter_1.DpiConverter.decode(y, this.dpiY));
    }
}
exports.TemplateResolution = TemplateResolution;
//# sourceMappingURL=TemplateResolution.js.map