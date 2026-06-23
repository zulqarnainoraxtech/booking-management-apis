import { TransactionStatus } from '@prisma/client';
import prisma from '../../config/prisma';
import buildQuery from '../../utils/queryBuilder';
import AppError from '../../utils/AppError';

export const getAllTransactions = async (query: any) => {
  const searchableFields: string[] = [];
  const filterableFields = ['status'];

  const { where, orderBy, skip, take, page, limit } = buildQuery(
    query,
    searchableFields,
    filterableFields
  );

  const [data, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        booking: {
          include: {
            user: true,
            service: true,
          },
        },
      },
    }),
    prisma.transaction.count({ where }),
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

export const getTransactionById = async (id: string) => {
  const transaction = await prisma.transaction.findUnique({
    where: { id },
    include: {
      booking: {
        include: {
          user: true,
          service: true,
        },
      },
    },
  });
  if (!transaction) {
    throw new AppError(404, 'Transaction not found');
  }
  return transaction;
};

export const updateTransactionStatus = async (id: string, status: TransactionStatus) => {
  await getTransactionById(id);

  return await prisma.transaction.update({
    where: { id },
    data: { status },
    include: {
      booking: true,
    },
  });
};
