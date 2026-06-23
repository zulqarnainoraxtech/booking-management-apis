export interface PaginationOptions {
  page?: number | string;
  limit?: number | string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationResult {
  page: number;
  limit: number;
  skip: number;
  take: number;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export const calculatePagination = (options: PaginationOptions): PaginationResult => {
  const page = Math.max(1, Number(options.page || 1));
  let limit = Math.max(1, Number(options.limit || 10));
  if (limit > 100) {
    limit = 100;
  }
  const skip = (page - 1) * limit;
  const take = limit;

  const sortBy = options.sortBy ? String(options.sortBy) : 'createdAt';
  const sortOrder = options.sortOrder === 'desc' ? 'desc' : 'asc';

  return {
    page,
    limit,
    skip,
    take,
    sortBy,
    sortOrder,
  };
};

export default calculatePagination;
