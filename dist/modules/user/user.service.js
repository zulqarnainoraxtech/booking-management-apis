"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = exports.createUser = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const queryBuilder_1 = __importDefault(require("../../utils/queryBuilder"));
const AppError_1 = __importDefault(require("../../utils/AppError"));
const createUser = async (data) => {
    return await prisma_1.default.user.create({
        data,
    });
};
exports.createUser = createUser;
const getAllUsers = async (query) => {
    const searchableFields = ['name', 'email'];
    const filterableFields = [];
    const { where, orderBy, skip, take, page, limit } = (0, queryBuilder_1.default)(query, searchableFields, filterableFields);
    const [data, total] = await Promise.all([
        prisma_1.default.user.findMany({
            where,
            orderBy,
            skip,
            take,
        }),
        prisma_1.default.user.count({ where }),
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
exports.getAllUsers = getAllUsers;
const getUserById = async (id) => {
    const user = await prisma_1.default.user.findUnique({
        where: { id },
    });
    if (!user) {
        throw new AppError_1.default(404, 'User not found');
    }
    return user;
};
exports.getUserById = getUserById;
const updateUser = async (id, data) => {
    await (0, exports.getUserById)(id);
    return await prisma_1.default.user.update({
        where: { id },
        data,
    });
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    await (0, exports.getUserById)(id);
    return await prisma_1.default.user.delete({
        where: { id },
    });
};
exports.deleteUser = deleteUser;
