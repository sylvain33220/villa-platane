import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import AdminStatCard from "../../components/admin/AdminStatCard";
import { adminStatsApi } from "../../api/service/admin/stats.api";

import type {
  AdminStats,
} from "../../api/types/admin/stats.types";

import "../../styles/AdminDashboardPage.css";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStats() {
      try {
        const response = await adminStatsApi.get({
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        setStats(response.data.stats);
      } catch {
        if (controller.signal.aborted) return;

        setHasError(true);
        toast.error("Unable to load dashboard statistics.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadStats();

    return () => controller.abort();
  }, []);

  return (
    <div className="admin-dashboard">
      <header className="admin-dashboard__header">
        <h1>Dashboard</h1>
        <p>Welcome to your Villa Platane administration.</p>
      </header>

      {isLoading && (
        <p role="status">Loading dashboard...</p>
      )}

      {!isLoading && hasError && (
        <p role="alert">
          Dashboard statistics are temporarily unavailable.
        </p>
      )}

      {!isLoading && stats && (
        <section
          className="admin-dashboard__stats"
          aria-label="Property statistics"
        >
          <AdminStatCard
            label="Pending bookings"
            value={stats.reservations.pending}
            description="Requests awaiting your response"
          />

          <AdminStatCard
            label="Upcoming stays"
            value={stats.reservations.upcoming}
            description="Confirmed upcoming reservations"
          />

          <AdminStatCard
            label="Pending payments"
            value={stats.payments.pending}
            description="Payments awaiting confirmation"
          />

          <AdminStatCard
            label="Reviews to approve"
            value={stats.reviews.pending}
            description="Guest reviews awaiting publication"
          />
        </section>
      )}

      <section className="admin-dashboard__actions">
        <h2>Manage your property</h2>

        <div className="admin-dashboard__action-grid">
          <Link to="/admin/reservations">
            Manage bookings →
          </Link>

          <Link to="/admin/calendar">
            Update availability →
          </Link>

          <Link to="/admin/prices">
            Manage prices →
          </Link>

          <Link to="/admin/reviews">
            Manage reviews →
          </Link>
        </div>
      </section>
    </div>
  );
}