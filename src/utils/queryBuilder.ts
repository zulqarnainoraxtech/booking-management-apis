import { calculatePagination } from './pagination';

interface QueryBuilderOptions {
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number | string;
  limit?: number | string;
  [key: string]: any;
}

export const buildQuery = (
  query: QueryBuilderOptions,
  searchableFields: string[] = [],
  filterableFields: string[] = []
) => {
  const { search, sortBy, sortOrder, page, limit, ...filters } = query;

  const pagination = calculatePagination({ page, limit, sortBy, sortOrder });

  const whereConditions: any[] = [];

  // Search logic (Prisma OR matching on searchable fields)
  if (search && searchableFields.length > 0) {
    whereConditions.push({
      OR: searchableFields.map((field) => ({
        [field]: {
          contains: search,
          mode: 'insensitive',
        },
      })),
    });
  }

  // Filter logic (Exact matches on filterable fields)
  Object.keys(filters).forEach((key) => {
    if (filterableFields.includes(key) && filters[key] !== undefined && filters[key] !== '') {
      const value = filters[key];
      whereConditions.push({
        [key]: value,
      });
    }
  });

  const where = whereConditions.length > 0 ? { AND: whereConditions } : {};

  const orderBy = {
    [pagination.sortBy]: pagination.sortOrder,
  };

  return {
    where,
    orderBy,
    skip: pagination.skip,
    take: pagination.take,
    page: pagination.page,
    limit: pagination.limit,
  };
};

export default buildQuery;
