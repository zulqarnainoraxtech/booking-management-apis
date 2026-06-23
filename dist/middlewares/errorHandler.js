"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const env_1 = __importDefault(require("../config/env"));
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';
    let errors = null;
    // Handle Zod Validation Errors
    if (err instanceof zod_1.ZodError) {
        statusCode = 400;
        message = 'Validation Error';
        errors = err.errors.map((e) => ({
            field: e.path.join('.'),
            message: e.message,
        }));
    }
    // Handle Prisma Known Request Errors
    else if (err instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        // P2002: Unique constraint failed
        if (err.code === 'P2002') {
            statusCode = 400;
            const target = err.meta?.target?.join(', ') || 'field';
            message = `Duplicate field value: ${target}. Must be unique.`;
        }
        // P2003: Foreign key constraint failed
        else if (err.code === 'P2003') {
            statusCode = 400;
            message = `Invalid reference: foreign key constraint failed.`;
        }
        // P2025: Record not found
        else if (err.code === 'P2025') {
            statusCode = 404;
            message = err.meta?.cause || 'Record not found';
        }
    }
    // Handle standard prisma validation/parse errors or DB connection issues
    else if (err instanceof client_1.Prisma.PrismaClientValidationError) {
        statusCode = 400;
        message = 'Database validation error. Check your payload fields.';
    }
    // Send Error Response
    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors }),
        ...(env_1.default.NODE_ENV === 'development' && { stack: err.stack }),
    });
};
exports.errorHandler = errorHandler;
exports.default = exports.errorHandler;
