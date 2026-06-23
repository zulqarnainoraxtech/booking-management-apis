"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBookingStatusSchema = exports.createBookingSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
exports.createBookingSchema = zod_1.z.object({
    body: zod_1.z.object({
        userId: zod_1.z.string({
            required_error: 'userId is required',
        }).uuid('Invalid user UUID'),
        serviceId: zod_1.z.string({
            required_error: 'serviceId is required',
        }).uuid('Invalid service UUID'),
        bookingDate: zod_1.z.string({
            required_error: 'bookingDate is required',
        }).datetime({ message: 'Invalid ISO 8601 datetime format' }),
    }),
});
exports.updateBookingStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        status: zod_1.z.nativeEnum(client_1.BookingStatus, {
            required_error: 'status is required',
            invalid_type_error: 'Invalid booking status',
        }),
    }),
});
