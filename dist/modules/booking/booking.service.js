"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBooking = exports.updateBookingStatus = exports.getBookingById = exports.getAllBookings = exports.createBooking = void 0;
const client_1 = require("@prisma/client");
const prisma_1 = __importDefault(require("../../config/prisma"));
const queryBuilder_1 = __importDefault(require("../../utils/queryBuilder"));
const AppError_1 = __importDefault(require("../../utils/AppError"));
const createBooking = async (data) => {
    const bookingDate = new Date(data.bookingDate);
    return await prisma_1.default.$transaction(async (tx) => {
        const user = await tx.user.findUnique({
            where: { id: data.userId },
        });
        if (!user) {
            throw new AppError_1.default(404, 'User not found');
        }
        const service = await tx.service.findUnique({
            where: { id: data.serviceId },
        });
        if (!service) {
            throw new AppError_1.default(404, 'Service not found');
        }
        const duplicate = await tx.booking.findFirst({
            where: {
                serviceId: data.serviceId,
                bookingDate: bookingDate,
                status: {
                    not: client_1.BookingStatus.CANCELLED,
                },
            },
        });
        if (duplicate) {
            throw new AppError_1.default(400, 'This service is already booked for the specified date and time');
        }
        const booking = await tx.booking.create({
            data: {
                userId: data.userId,
                serviceId: data.serviceId,
                bookingDate,
                status: client_1.BookingStatus.PENDING,
            },
        });
        const transaction = await tx.transaction.create({
            data: {
                bookingId: booking.id,
                amount: service.price,
                status: client_1.TransactionStatus.PENDING,
            },
        });
        return {
            ...booking,
            transaction,
        };
    });
};
exports.createBooking = createBooking;
const getAllBookings = async (query) => {
    const searchableFields = [];
    const filterableFields = ['status', 'userId', 'serviceId'];
    const { where, orderBy, skip, take, page, limit } = (0, queryBuilder_1.default)(query, searchableFields, filterableFields);
    const [data, total] = await Promise.all([
        prisma_1.default.booking.findMany({
            where,
            orderBy,
            skip,
            take,
            include: {
                user: true,
                service: true,
                transaction: true,
            },
        }),
        prisma_1.default.booking.count({ where }),
    ]);
    const totalPage = Math.ceil(total / limit);
    return {
        meta: {
            page,
            limit,
            total,
            totalPage,
        },
        data,
    };
};
exports.getAllBookings = getAllBookings;
const getBookingById = async (id) => {
    const booking = await prisma_1.default.booking.findUnique({
        where: { id },
        include: {
            user: true,
            service: true,
            transaction: true,
        },
    });
    if (!booking) {
        throw new AppError_1.default(404, 'Booking not found');
    }
    return booking;
};
exports.getBookingById = getBookingById;
const updateBookingStatus = async (id, status) => {
    await (0, exports.getBookingById)(id);
    return await prisma_1.default.booking.update({
        where: { id },
        data: { status },
        include: {
            transaction: true,
        },
    });
};
exports.updateBookingStatus = updateBookingStatus;
const cancelBooking = async (id) => {
    const booking = await (0, exports.getBookingById)(id);
    if (booking.status === client_1.BookingStatus.COMPLETED) {
        throw new AppError_1.default(400, 'Cannot cancel a completed booking');
    }
    return await prisma_1.default.booking.update({
        where: { id },
        data: { status: client_1.BookingStatus.CANCELLED },
        include: {
            transaction: true,
        },
    });
};
exports.cancelBooking = cancelBooking;
