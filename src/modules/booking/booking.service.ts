import { BookingStatus, TransactionStatus } from '@prisma/client';
import prisma from '../../config/prisma';
import buildQuery from '../../utils/queryBuilder';
import AppError from '../../utils/AppError';

export const createBooking = async (data: {
  userId: string;
  serviceId: string;
  bookingDate: string;
}) => {
  const bookingDate = new Date(data.bookingDate);

  return await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: data.userId },
    });
    if (!user) {
      throw new AppError(404, 'User not found');
    }

    const service = await tx.service.findUnique({
      where: { id: data.serviceId },
    });
    if (!service) {
      throw new AppError(404, 'Service not found');
    }

    const duplicate = await tx.booking.findFirst({
      where: {
        serviceId: data.serviceId,
        bookingDate: bookingDate,
        status: {
          not: BookingStatus.CANCELLED,
        },
      },
    });
    if (duplicate) {
      throw new AppError(400, 'This service is already booked for the specified date and time');
    }

    const booking = await tx.booking.create({
      data: {
        userId: data.userId,
        serviceId: data.serviceId,
        bookingDate,
        status: BookingStatus.PENDING,
      },
    });

    const transaction = await tx.transaction.create({
      data: {
        bookingId: booking.id,
        amount: service.price,
        status: TransactionStatus.PENDING,
      },
    });

    return {
      ...booking,
      transaction,
    };
  });
};

export const getAllBookings = async (query: any) => {
  const searchableFields: string[] = [];
  const filterableFields = ['status', 'userId', 'serviceId'];

  const { where, orderBy, skip, take, page, limit } = buildQuery(
    query,
    searchableFields,
    filterableFields
  );

  const [data, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        user: true,
        service: true,
        transaction: true,
      },
    }),
    prisma.booking.count({ where }),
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

export const getBookingById = async (id: string) => {
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      user: true,
      service: true,
      transaction: true,
    },
  });
  if (!booking) {
    throw new AppError(404, 'Booking not found');
  }
  return booking;
};

export const updateBookingStatus = async (id: string, status: BookingStatus) => {
  await getBookingById(id);

  return await prisma.booking.update({
    where: { id },
    data: { status },
    include: {
      transaction: true,
    },
  });
};

export const cancelBooking = async (id: string) => {
  const booking = await getBookingById(id);

  if (booking.status === BookingStatus.COMPLETED) {
    throw new AppError(400, 'Cannot cancel a completed booking');
  }

  return await prisma.booking.update({
    where: { id },
    data: { status: BookingStatus.CANCELLED },
    include: {
      transaction: true,
    },
  });
};
