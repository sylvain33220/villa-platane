import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

import type {
  PricingPeriod,
  UpdatePricingPeriodInput,
  UpdatePricingRateInput,
} from "../../../api/types/admin/pricings.types";

import type { RateDraft } from "./pricings.tools";
import { toInput, toNullableNumber, isValidAmount } from "./pricings.tools";

import "../../../styles/pricing-period-modal.css";

interface Props {
  period: PricingPeriod;
  onClose: () => void;
  onSavePeriod: (
    periodId: number,
    payload: UpdatePricingPeriodInput,
  ) => Promise<void>;
  onSaveRate: (
    rateId: number,
    payload: UpdatePricingRateInput,
  ) => Promise<void>;
}

export default function PricingPeriodModal({
  period,
  onClose,
  onSavePeriod,
  onSaveRate,
}: Props) {
  const [titleFr, setTitleFr] = useState(period.titleFr);
  const [titleEn, setTitleEn] = useState(period.titleEn);

  const [baseGuests, setBaseGuests] = useState(toInput(period.baseGuests));

  const [maxGuests, setMaxGuests] = useState(toInput(period.maxGuests));

  const [extraGuestFeeEur, setExtraGuestFeeEur] = useState(
    toInput(period.extraGuestFeeEur),
  );

  const [extraGuestFeeGbp, setExtraGuestFeeGbp] = useState(
    toInput(period.extraGuestFeeGbp),
  );

  const [rates, setRates] = useState<RateDraft[]>(() =>
    [...period.rates]
      .sort((a, b) => a.nights - b.nights)
      .map((rate) => ({
        id: rate.id,
        nights: rate.nights,
        amountEur: toInput(rate.amountEur),
        amountGbp: toInput(rate.amountGbp),
      })),
  );

  const [isSavingPeriod, setIsSavingPeriod] = useState(false);
  const [savingRateId, setSavingRateId] = useState<number | null>(null);

  const isBusy = isSavingPeriod || savingRateId !== null;

  const updateRate = (
    rateId: number,
    field: "amountEur" | "amountGbp",
    value: string,
  ) => {
    setRates((previous) =>
      previous.map((rate) =>
        rate.id === rateId ? { ...rate, [field]: value } : rate,
      ),
    );
  };

  const handleSavePeriod = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isBusy) return;

    const base = toNullableNumber(baseGuests);
    const max = toNullableNumber(maxGuests);
    const feeEur = toNullableNumber(extraGuestFeeEur);
    const feeGbp = toNullableNumber(extraGuestFeeGbp);

    if (!titleFr.trim() || !titleEn.trim()) {
      toast.error("Both season titles are required.");
      return;
    }

    if (
      (base !== null && (!Number.isInteger(base) || base < 1)) ||
      (max !== null && (!Number.isInteger(max) || max < 1)) ||
      (base !== null && max !== null && base > max) ||
      !isValidAmount(extraGuestFeeEur) ||
      !isValidAmount(extraGuestFeeGbp)
    ) {
      toast.error("Please check the guest limits and fees.");
      return;
    }

    setIsSavingPeriod(true);

    try {
      await onSavePeriod(period.id, {
        titleFr: titleFr.trim(),
        titleEn: titleEn.trim(),
        baseGuests: base,
        maxGuests: max,
        extraGuestFeeEur: feeEur,
        extraGuestFeeGbp: feeGbp,
      });

      toast.success("Season settings updated.");
    } catch (error) {
      console.error("Failed to update pricing period:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update season settings.",
      );
    } finally {
      setIsSavingPeriod(false);
    }
  };

  const handleSaveRate = async (rate: RateDraft) => {
    if (isBusy) return;

    if (!isValidAmount(rate.amountEur) || !isValidAmount(rate.amountGbp)) {
      toast.error("Prices must be positive or zero.");
      return;
    }

    setSavingRateId(rate.id);

    try {
      await onSaveRate(rate.id, {
        amountEur: toNullableNumber(rate.amountEur),
        amountGbp: toNullableNumber(rate.amountGbp),
      });

      toast.success(`${rate.nights}-night rate updated.`);
    } catch (error) {
      console.error("Failed to update pricing rate:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update pricing rate.",
      );
    } finally {
      setSavingRateId(null);
    }
  };

  return (
    <div className="pricing-modal-backdrop">
      <section
        className="pricing-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pricing-modal-title"
      >
        <header className="pricing-modal__header">
          <div>
            <h2 id="pricing-modal-title">Edit pricing period</h2>
            <p>{period.titleEn}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            aria-label="Close pricing editor"
            className="pricing-modal__close"
          >
            <X size={20} />
          </button>
        </header>

        <div className="pricing-modal__body">
          <form
            className="pricing-modal__section"
            onSubmit={(event) => void handleSavePeriod(event)}
          >
            <h3>Season settings</h3>

            <div className="pricing-modal__grid">
              <label>
                <span>French title</span>
                <input
                  type="text"
                  value={titleFr}
                  maxLength={255}
                  onChange={(event) => setTitleFr(event.target.value)}
                  required
                />
              </label>

              <label>
                <span>English title</span>
                <input
                  type="text"
                  value={titleEn}
                  maxLength={255}
                  onChange={(event) => setTitleEn(event.target.value)}
                  required
                />
              </label>

              <label>
                <span>Base guests</span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={baseGuests}
                  placeholder="Default"
                  onChange={(event) => setBaseGuests(event.target.value)}
                />
              </label>

              <label>
                <span>Maximum guests</span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={maxGuests}
                  onChange={(event) => setMaxGuests(event.target.value)}
                />
              </label>

              <label>
                <span>Extra guest fee (€)</span>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={extraGuestFeeEur}
                  onChange={(event) => setExtraGuestFeeEur(event.target.value)}
                />
              </label>

              <label>
                <span>Extra guest fee (£)</span>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={extraGuestFeeGbp}
                  onChange={(event) => setExtraGuestFeeGbp(event.target.value)}
                />
              </label>
            </div>

            <p className="pricing-modal__hint">
              Leave optional amounts empty to use the default pricing
              configuration.
            </p>

            <div className="pricing-modal__actions">
              <button
                type="submit"
                className="pricing-modal__submit"
                disabled={isBusy}
              >
                {isSavingPeriod ? "Saving..." : "Save season settings"}
              </button>
            </div>
          </form>

          <section className="pricing-modal__section">
            <h3>Rates by length of stay</h3>

            <p className="pricing-modal__hint">Each row is saved separately.</p>

            <div className="pricing-modal__table-wrapper">
              <table className="pricing-modal__table">
                <thead>
                  <tr>
                    <th>Nights</th>
                    <th>EUR (€)</th>
                    <th>GBP (£)</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {rates.map((rate) => (
                    <tr key={rate.id}>
                      <td>
                        <strong>{rate.nights}</strong>
                      </td>

                      <td>
                        <input
                          type="number"
                          min={0}
                          step="0.01"
                          aria-label={`${rate.nights} nights EUR`}
                          value={rate.amountEur}
                          onChange={(event) =>
                            updateRate(rate.id, "amountEur", event.target.value)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          min={0}
                          step="0.01"
                          aria-label={`${rate.nights} nights GBP`}
                          value={rate.amountGbp}
                          onChange={(event) =>
                            updateRate(rate.id, "amountGbp", event.target.value)
                          }
                        />
                      </td>

                      <td>
                        <button
                          type="button"
                          className="pricing-modal__rate-save"
                          disabled={isBusy}
                          onClick={() => void handleSaveRate(rate)}
                        >
                          {savingRateId === rate.id ? "Saving..." : "Save"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <footer className="pricing-modal__footer">
          <button type="button" onClick={onClose} disabled={isBusy}>
            Close
          </button>
        </footer>
      </section>
    </div>
  );
}
