"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildQuery = void 0;
const pagination_1 = require("./pagination");
const buildQuery = (query, searchableFields = [], filterableFields = []) => {
    const { search, sortBy, sortOrder, page, limit, ...filters } = query;
    const pagination = (0, pagination_1.calculatePagination)({ page, limit, sortBy, sortOrder });
    const whereConditions = [];
    // Search logic (Prisma OR matching on searchable fields)
    if (search && searchableFields.length > 0) {
        whereConditions.push({
            OR: searchableFields.map((field) => ({
                [field]: {
                    contains: search,
                    mode: 'insensitive',
                },
            })),
        });
    }
    // Filter logic (Exact matches on filterable fields)
    Object.keys(filters).forEach((key) => {
        if (filterableFields.includes(key) && filters[key] !== undefined && filters[key] !== '') {
            const value = filters[key];
            whereConditions.push({
                [key]: value,
            });
        }
    });
    const where = whereConditions.length > 0 ? { AND: whereConditions } : {};
    const orderBy = {
        [pagination.sortBy]: pagination.sortOrder,
    };
    return {
        where,
        orderBy,
        skip: pagination.skip,
        take: pagination.take,
        page: pagination.page,
        limit: pagination.limit,
    };
};
exports.buildQuery = buildQuery;
exports.default = exports.buildQuery;
