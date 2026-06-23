"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateServiceSchema = exports.createServiceSchema = void 0;
const zod_1 = require("zod");
exports.createServiceSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string({
            required_error: 'Name is required',
        }).trim().min(1, 'Name cannot be empty'),
        description: zod_1.z.string({
            required_error: 'Description is required',
        }).trim().min(1, 'Description cannot be empty'),
        price: zod_1.z.number({
            required_error: 'Price is required',
        }).nonnegative('Price must be a non-negative number'),
        durationInMinutes: zod_1.z.number({
            required_error: 'Duration in minutes is required',
        }).int('Duration must be an integer').positive('Duration must be a positive number'),
    }),
});
exports.updateServiceSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().trim().min(1, 'Name cannot be empty').optional(),
        description: zod_1.z.string().trim().min(1, 'Description cannot be empty').optional(),
        price: zod_1.z.number().nonnegative('Price must be a non-negative number').optional(),
        durationInMinutes: zod_1.z.number().int('Duration must be an integer').positive('Duration must be a positive number').optional(),
    }),
});
