import { ApiError } from "../../lib/api_error";
import asyncWrapper from "../../lib/async_wrapper";
import { ErrorCode } from "../../lib/error_codes";
import { StatusCode } from "../../lib/status_codes";
import { verifyToken } from "../utils/auth/jwt";

export const verifySubjectToken = asyncWrapper(
  async (req, res, next) => {
    const token = req.authorization
    if (!token) {
      throw new ApiError('No token provided', ErrorCode.BAD_REQUEST, StatusCode.NOT_AUTHORIZED);
    }

    const decoded = verifyToken(token);
    req.subject = decoded;
    next();
  }
);

export const restrictTo = (permissions: string[]) => asyncWrapper(
  async (req, res, next) => {
    const subjectPermissions = req.subject.permissions || [];

    const isSuperAdmin = req.subject.role == 'super_admin';
    
    const hasPermission = isSuperAdmin || permissions.every(perm => subjectPermissions.some(p => p.name === perm));
    if (!hasPermission) {
      return next(new ApiError('Insufficient permissions', ErrorCode.BAD_REQUEST, StatusCode.NOT_AUTHORIZED));
    }

    next();
  }
);
