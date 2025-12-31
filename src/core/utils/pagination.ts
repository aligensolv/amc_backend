import { PaginationMeta } from '../interfaces/pagination';
export const withPagination = <T>(data: T[], page: number, pageSize: number, total: number): PaginationMeta<T> => {
  const pageCount = Math.ceil(total / pageSize);

  return {
    page,
    pageSize,
    total,
    pageCount,
    data: data as T,
  };
};
