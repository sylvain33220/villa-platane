// src/services/stats.service.ts

import { RowDataPacket } from "mysql2";

import { db as database } from "../config/database";

export interface AdminStats {
  reservations: {
    pending: number;
    confirmed: number;
    cancelled: number;
    upcoming: number;
  };
  payments: {
    pending: number;
    paid: number;
    revenue: number;
    awaitingAmount: number;
  };
  reviews: {
    pending: number;
    published: number;
  };
}

interface CountRow extends RowDataPacket {
  count: number;
}

interface AmountRow extends RowDataPacket {
  amount: string | number | null;
}

export const getAdminStats = async (): Promise<AdminStats> => {
  const [
    [pendingReservations],
    [confirmedReservations],
    [cancelledReservations],
    [upcomingReservations],
    [pendingPayments],
    [paidPayments],
    [revenue],
    [awaitingAmount],
    [pendingReviews],
    [publishedReviews],
  ] = await Promise.all([
    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM reservations
        WHERE status = 'pending'
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM reservations
        WHERE status = 'confirmed'
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM reservations
        WHERE status = 'cancelled'
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM reservations
        WHERE status = 'confirmed'
          AND end_date >= CURDATE()
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM payments
        WHERE status = 'pending'
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM payments
        WHERE status = 'paid'
      `,
    ),

    database.execute<AmountRow[]>(
      `
        SELECT COALESCE(SUM(amount), 0) AS amount
        FROM payments
        WHERE status = 'paid'
      `,
    ),

    database.execute<AmountRow[]>(
      `
        SELECT COALESCE(SUM(amount), 0) AS amount
        FROM payments
        WHERE status = 'pending'
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM reviews
        WHERE visible = FALSE
      `,
    ),

    database.execute<CountRow[]>(
      `
        SELECT COUNT(*) AS count
        FROM reviews
        WHERE visible = TRUE
      `,
    ),
  ]);

  return {
    reservations: {
      pending: Number(pendingReservations[0]?.count ?? 0),
      confirmed: Number(confirmedReservations[0]?.count ?? 0),
      cancelled: Number(cancelledReservations[0]?.count ?? 0),
      upcoming: Number(upcomingReservations[0]?.count ?? 0),
    },

    payments: {
      pending: Number(pendingPayments[0]?.count ?? 0),
      paid: Number(paidPayments[0]?.count ?? 0),
      revenue: Number(revenue[0]?.amount ?? 0),
      awaitingAmount: Number(awaitingAmount[0]?.amount ?? 0),
    },

    reviews: {
      pending: Number(pendingReviews[0]?.count ?? 0),
      published: Number(publishedReviews[0]?.count ?? 0),
    },
  };
};