"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTransactionStatusSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
exports.updateTransactionStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        status: zod_1.z.nativeEnum(client_1.TransactionStatus, {
            required_error: 'status is required',
            invalid_type_error: 'Invalid transaction status',
        }),
    }),
});
