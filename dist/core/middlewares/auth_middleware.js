"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.restrictTo = exports.verifySubjectToken = void 0;
const api_error_1 = require("../../lib/api_error");
const async_wrapper_1 = __importDefault(require("../../lib/async_wrapper"));
const error_codes_1 = require("../../lib/error_codes");
const status_codes_1 = require("../../lib/status_codes");
const jwt_1 = require("../utils/auth/jwt");
exports.verifySubjectToken = (0, async_wrapper_1.default)(async (req, res, next) => {
    const token = req.authorization;
    if (!token) {
        throw new api_error_1.ApiError('No token provided', error_codes_1.ErrorCode.BAD_REQUEST, status_codes_1.StatusCode.NOT_AUTHORIZED);
    }
    const decoded = (0, jwt_1.verifyToken)(token);
    req.subject = decoded;
    next();
});
const restrictTo = (permissions) => (0, async_wrapper_1.default)(async (req, res, next) => {
    const subjectPermissions = req.subject.permissions || [];
    const isSuperAdmin = req.subject.role == 'super_admin';
    const hasPermission = isSuperAdmin || permissions.every(perm => subjectPermissions.some(p => p.name === perm));
    if (!hasPermission) {
        return next(new api_error_1.ApiError('Insufficient permissions', error_codes_1.ErrorCode.BAD_REQUEST, status_codes_1.StatusCode.NOT_AUTHORIZED));
    }
    next();
});
exports.restrictTo = restrictTo;
