"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculatePagination = void 0;
const calculatePagination = (options) => {
    const page = Math.max(1, Number(options.page || 1));
    let limit = Math.max(1, Number(options.limit || 10));
    if (limit > 100) {
        limit = 100;
    }
    const skip = (page - 1) * limit;
    const take = limit;
    const sortBy = options.sortBy ? String(options.sortBy) : 'createdAt';
    const sortOrder = options.sortOrder === 'desc' ? 'desc' : 'asc';
    return {
        page,
        limit,
        skip,
        take,
        sortBy,
        sortOrder,
    };
};
exports.calculatePagination = calculatePagination;
exports.default = exports.calculatePagination;
