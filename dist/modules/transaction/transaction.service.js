"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTransactionStatus = exports.getTransactionById = exports.getAllTransactions = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const queryBuilder_1 = __importDefault(require("../../utils/queryBuilder"));
const AppError_1 = __importDefault(require("../../utils/AppError"));
const getAllTransactions = async (query) => {
    const searchableFields = [];
    const filterableFields = ['status'];
    const { where, orderBy, skip, take, page, limit } = (0, queryBuilder_1.default)(query, searchableFields, filterableFields);
    const [data, total] = await Promise.all([
        prisma_1.default.transaction.findMany({
            where,
            orderBy,
            skip,
            take,
            include: {
                booking: {
                    include: {
                        user: true,
                        service: true,
                    },
                },
            },
        }),
        prisma_1.default.transaction.count({ where }),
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
exports.getAllTransactions = getAllTransactions;
const getTransactionById = async (id) => {
    const transaction = await prisma_1.default.transaction.findUnique({
        where: { id },
        include: {
            booking: {
                include: {
                    user: true,
                    service: true,
                },
            },
        },
    });
    if (!transaction) {
        throw new AppError_1.default(404, 'Transaction not found');
    }
    return transaction;
};
exports.getTransactionById = getTransactionById;
const updateTransactionStatus = async (id, status) => {
    await (0, exports.getTransactionById)(id);
    return await prisma_1.default.transaction.update({
        where: { id },
        data: { status },
        include: {
            booking: true,
        },
    });
};
exports.updateTransactionStatus = updateTransactionStatus;
