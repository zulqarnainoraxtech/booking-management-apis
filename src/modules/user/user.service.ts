import prisma from '../../config/prisma';
import buildQuery from '../../utils/queryBuilder';
import AppError from '../../utils/AppError';

export const createUser = async (data: { name: string; email: string }) => {
  return await prisma.user.create({
    data,
  });
};

export const getAllUsers = async (query: any) => {
  const searchableFields = ['name', 'email'];
  const filterableFields: string[] = [];

  const { where, orderBy, skip, take, page, limit } = buildQuery(
    query,
    searchableFields,
    filterableFields
  );

  const [data, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy,
      skip,
      take,
    }),
    prisma.user.count({ where }),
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

export const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
  });
  if (!user) {
    throw new AppError(404, 'User not found');
  }
  return user;
};

export const updateUser = async (id: string, data: { name?: string; email?: string }) => {
  await getUserById(id);

  return await prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (id: string) => {
  await getUserById(id);

  return await prisma.user.delete({
    where: { id },
  });
};
