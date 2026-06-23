"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteService = exports.updateService = exports.getServiceById = exports.getAllServices = exports.createService = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const queryBuilder_1 = __importDefault(require("../../utils/queryBuilder"));
const AppError_1 = __importDefault(require("../../utils/AppError"));
const createService = async (data) => {
    return await prisma_1.default.service.create({
        data,
    });
};
exports.createService = createService;
const getAllServices = async (query) => {
    const searchableFields = ['name'];
    const filterableFields = [];
    const { where, orderBy, skip, take, page, limit } = (0, queryBuilder_1.default)(query, searchableFields, filterableFields);
    const priceConditions = {};
    if (query.minPrice !== undefined && query.minPrice !== '') {
        priceConditions.gte = parseFloat(query.minPrice);
    }
    if (query.maxPrice !== undefined && query.maxPrice !== '') {
        priceConditions.lte = parseFloat(query.maxPrice);
    }
    if (Object.keys(priceConditions).length > 0) {
        if (!where.AND) {
            where.AND = [];
        }
        where.AND.push({ price: priceConditions });
    }
    const [data, total] = await Promise.all([
        prisma_1.default.service.findMany({
            where,
            orderBy,
            skip,
            take,
        }),
        prisma_1.default.service.count({ where }),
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
exports.getAllServices = getAllServices;
const getServiceById = async (id) => {
    const service = await prisma_1.default.service.findUnique({
        where: { id },
    });
    if (!service) {
        throw new AppError_1.default(404, 'Service not found');
    }
    return service;
};
exports.getServiceById = getServiceById;
const updateService = async (id, data) => {
    await (0, exports.getServiceById)(id);
    return await prisma_1.default.service.update({
        where: { id },
        data,
    });
};
exports.updateService = updateService;
const deleteService = async (id) => {
    await (0, exports.getServiceById)(id);
    return await prisma_1.default.service.delete({
        where: { id },
    });
};
exports.deleteService = deleteService;
