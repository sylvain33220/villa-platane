import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Tags } from "lucide-react";

import { adminPricingsApi } from "../../api/service/admin/pricings.api";
import PricingPeriodModal from "../../components/admin/pricings/PricingPeriodModal";
import type {
  PricingPeriod,
  UpdatePricingPeriodInput,
  UpdatePricingRateInput,
} from "../../api/types/admin/pricings.types";

import PricingPeriodCard from "../../components/admin/pricings/PricingPeriodCard";

import "../../styles/admin-pricings.css";

export default function AdminPricesPage() {
  const [periods, setPeriods] = useState<PricingPeriod[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [editingPeriod, setEditingPeriod] = useState<PricingPeriod | null>(
    null,
  );

  const refreshPricing = async () => {
    const response = await adminPricingsApi.getAll();

    const updatedPeriods = [...response.pricing].sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );

    setPeriods(updatedPeriods);

    setEditingPeriod((current) =>
      current
        ? (updatedPeriods.find((period) => period.id === current.id) ?? null)
        : null,
    );
  };
  const handleSavePeriod = async (
    periodId: number,
    payload: UpdatePricingPeriodInput,
  ) => {
    await adminPricingsApi.updatePeriod(periodId, payload);
    await refreshPricing();
  };

  const handleSaveRate = async (
    rateId: number,
    payload: UpdatePricingRateInput,
  ) => {
    await adminPricingsApi.updateRate(rateId, payload);
    await refreshPricing();
  };
  useEffect(() => {
    const controller = new AbortController();

    const loadPricing = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        const response = await adminPricingsApi.getAll({
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        setPeriods(
          [...response.pricing].sort((a, b) => a.sortOrder - b.sortOrder),
        );
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Failed to load admin pricing:", error);

        setHasError(true);
        toast.error("Unable to load pricing information.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadPricing();

    return () => controller.abort();
  }, []);

  return (
    <div className="admin-prices-page">
      <header className="admin-prices-page__header">
        <div>
          <h1>Pricing management</h1>

          <p>Manage seasonal rates and accommodation pricing.</p>
        </div>

        <Tags size={28} />
      </header>

      {isLoading ? (
        <p>Loading pricing periods...</p>
      ) : hasError ? (
        <div className="admin-prices-page__empty">
          Unable to load pricing information.
        </div>
      ) : periods.length === 0 ? (
        <div className="admin-prices-page__empty">
          No pricing periods configured.
        </div>
      ) : (
        <div className="admin-prices-page__grid">
          {periods.map((period) => (
            <PricingPeriodCard
              key={period.id}
              period={period}
              onEdit={() => setEditingPeriod(period)}
            />
          ))}
        </div>
      )}
      {editingPeriod && (
        <PricingPeriodModal
          key={editingPeriod.id}
          period={editingPeriod}
          onClose={() => setEditingPeriod(null)}
          onSavePeriod={handleSavePeriod}
          onSaveRate={handleSaveRate}
        />
      )}
    </div>
  );
}
