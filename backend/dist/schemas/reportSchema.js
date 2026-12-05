"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportSchema = void 0;
const zod_1 = require("zod");
exports.reportSchema = zod_1.z.object({
    userId: zod_1.z.string(),
    content: zod_1.z.string(),
    date: zod_1.z.date()
});
