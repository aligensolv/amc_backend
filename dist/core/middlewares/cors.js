"use strict";
// src/middlewares/security/corsMiddleware.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsMiddleware = corsMiddleware;
exports.corsMiddlewareDev = corsMiddlewareDev;
exports.corsMiddlewareProduction = corsMiddlewareProduction;
exports.corsMiddlewareAPI = corsMiddlewareAPI;
exports.corsMiddlewareDynamic = corsMiddlewareDynamic;
exports.corsPreflightHandler = corsPreflightHandler;
const cors_1 = __importDefault(require("cors"));
/**
 * Default CORS configuration
 */
const defaultConfig = {
    origin: false, // Disable CORS by default for security
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Origin',
        'X-Requested-With',
        'Content-Type',
        'Accept',
        'Authorization',
        'X-Request-ID',
        'X-Correlation-ID',
    ],
    exposedHeaders: [
        'X-Request-ID',
        'X-Correlation-ID',
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
        'X-RateLimit-Reset',
    ],
    credentials: false,
    maxAge: 86400, // 24 hours
    optionsSuccessStatus: 200,
};
/**
 * Creates a CORS middleware with configurable options
 *
 * Cross-Origin Resource Sharing (CORS) is a mechanism that allows
 * restricted resources on a web page to be requested from another
 * domain outside the domain from which the first resource was served.
 *
 * @param config - CORS configuration options
 * @returns Express CORS middleware
 *
 * @example
 * ```typescript
 * import { corsMiddleware } from './middlewares';
 *
 * // Allow specific origins
 * app.use(corsMiddleware({
 *   origin: ['https://example.com', 'https://app.example.com'],
 *   credentials: true
 * }));
 *
 * // Dynamic origin validation
 * app.use(corsMiddleware({
 *   origin: (origin, callback) => {
 *     const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [];
 *     if (!origin || allowedOrigins.includes(origin)) {
 *       callback(null, true);
 *     } else {
 *       callback(new Error('Not allowed by CORS'));
 *     }
 *   }
 * }));
 * ```
 */
function corsMiddleware(config = {}) {
    const finalConfig = { ...defaultConfig, ...config };
    return (0, cors_1.default)(finalConfig);
}
/**
 * Development CORS configuration - allows all origins
 * ⚠️  WARNING: Only use in development environments!
 */
function corsMiddlewareDev() {
    return corsMiddleware({
        origin: true, // Allow all origins
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'],
        allowedHeaders: ['*'],
    });
}
/**
 * Production CORS configuration with strict origin validation
 */
function corsMiddlewareProduction(allowedOrigins) {
    return corsMiddleware({
        origin: (origin, callback) => {
            // Allow requests with no origin (like mobile apps or curl requests)
            if (!origin) {
                return callback(null, true);
            }
            if (allowedOrigins.includes(origin)) {
                callback(null, true);
            }
            else {
                callback(new Error(`Origin ${origin} not allowed by CORS policy`));
            }
        },
        credentials: true,
        maxAge: 86400, // 24 hours
    });
}
/**
 * API-only CORS configuration
 * Suitable for REST APIs that don't need to support credentials
 */
function corsMiddlewareAPI(allowedOrigins = []) {
    return corsMiddleware({
        origin: allowedOrigins.length > 0 ? allowedOrigins : false,
        credentials: false,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        allowedHeaders: [
            'Content-Type',
            'Authorization',
            'X-Request-ID',
            'X-API-Key',
        ],
        exposedHeaders: [
            'X-Request-ID',
            'X-Total-Count',
            'X-Page-Count',
        ],
    });
}
/**
 * Creates CORS middleware with dynamic origin validation based on environment
 */
function corsMiddlewareDynamic() {
    const isDevelopment = process.env.NODE_ENV === 'development';
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map(origin => origin.trim()) || [];
    if (isDevelopment) {
        return corsMiddlewareDev();
    }
    return corsMiddlewareProduction(allowedOrigins);
}
/**
 * Preflight handler for complex CORS requests
 * Handles OPTIONS requests efficiently
 */
function corsPreflightHandler(req, res, next) {
    if (req.method === 'OPTIONS') {
        res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
        res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
        res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization,X-Request-ID');
        res.header('Access-Control-Max-Age', '86400');
        return res.sendStatus(200);
    }
    next();
}
