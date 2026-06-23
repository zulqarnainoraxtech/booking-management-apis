import prisma from '../../config/prisma';
import buildQuery from '../../utils/queryBuilder';
import AppError from '../../utils/AppError';

export const createService = async (data: {
  name: string;
  description: string;
  price: number;
  durationInMinutes: number;
}) => {
  return await prisma.service.create({
    data,
  });
};

export const getAllServices = async (query: any) => {
  const searchableFields = ['name'];
  const filterableFields: string[] = [];

  const { where, orderBy, skip, take, page, limit } = buildQuery(
    query,
    searchableFields,
    filterableFields
  );

  const priceConditions: any = {};
  if (query.minPrice !== undefined && query.minPrice !== '') {
    priceConditions.gte = parseFloat(query.minPrice);
  }
  if (query.maxPrice !== undefined && query.maxPrice !== '') {
    priceConditions.lte = parseFloat(query.maxPrice);
  }

  if (Object.keys(priceConditions).length > 0) {
    if (!where.AND) {
      (where as any).AND = [];
    }
    (where as any).AND.push({ price: priceConditions });
  }

  const [data, total] = await Promise.all([
    prisma.service.findMany({
      where,
      orderBy,
      skip,
      take,
    }),
    prisma.service.count({ where }),
  ]);

  const totalPage = Math.ceil(total / limit);

  return {
    meta: {
      page,
      limit,
      total,
      totalPage,
    },
    data,
  };
};

export const getServiceById = async (id: string) => {
  const service = await prisma.service.findUnique({
    where: { id },
  });
  if (!service) {
    throw new AppError(404, 'Service not found');
  }
  return service;
};

export const updateService = async (
  id: string,
  data: {
    name?: string;
    description?: string;
    price?: number;
    durationInMinutes?: number;
  }
) => {
  await getServiceById(id);

  return await prisma.service.update({
    where: { id },
    data,
  });
};

export const deleteService = async (id: string) => {
  await getServiceById(id);

  return await prisma.service.delete({
    where: { id },
  });
};
