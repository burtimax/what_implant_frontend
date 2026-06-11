export enum Tokens {
  Access = "access_token",
  Refresh = "refresh_token",
}

export interface PaginationWrapper<T> {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  hasPrevious: boolean;
  hasNext: boolean;
  data: T[];
}
