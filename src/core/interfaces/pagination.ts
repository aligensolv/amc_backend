export interface PaginationMeta<T> {
    data: T
    page: number;
    pageSize: number;
    total: number;
    pageCount: number;
}
