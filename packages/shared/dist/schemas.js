"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealCreateSchema = exports.LoginSchema = exports.SignupSchema = void 0;
const zod_1 = require("zod");
exports.SignupSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    ref: zod_1.z.string().optional(),
});
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string(),
});
exports.DealCreateSchema = zod_1.z.object({
    merchantId: zod_1.z.string(),
    title: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
    url: zod_1.z.string().url(),
    cashbackRate: zod_1.z.number().min(0).max(1),
    active: zod_1.z.boolean().default(true),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
});
