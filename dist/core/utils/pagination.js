"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withPagination = void 0;
const withPagination = (data, page, pageSize, total) => {
    const pageCount = Math.ceil(total / pageSize);
    return {
        page,
        pageSize,
        total,
        pageCount,
        data: data,
    };
};
exports.withPagination = withPagination;
