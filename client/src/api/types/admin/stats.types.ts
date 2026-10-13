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

export interface AdminStatsResponse {
  status: string;
  data: {
    stats: AdminStats;
  };
}