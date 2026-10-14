import { useState } from "react";
import { CalendarDays, Mail, Phone, Users, X } from "lucide-react";

import type {
  Reservation,
  ReservationStatus,
} from "../../../api/types/admin/reservations.types";

import ReservationStatusBadge from "./ReservationStatusBadge";
import { formatReservationAmount } from "../../../utils/reservation-format";
import "../../../styles/reservation-details.css";
interface Props {
  reservation: Reservation;
  isSaving: boolean;
  onClose: () => void;
  onChangeStatus: (status: ReservationStatus) => Promise<void>;
}

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(value));

export default function ReservationDetails({
  reservation,
  isSaving,
  onClose,
  onChangeStatus,
}: Props) {
  const [pendingStatus, setPendingStatus] = useState<ReservationStatus | null>(
    null,
  );

  const guestName = `${reservation.guestFirstName} ${reservation.guestLastName}`;

  const handleChangeStatus = async () => {
    if (!pendingStatus || isSaving) return;

    await onChangeStatus(pendingStatus);
    setPendingStatus(null);
  };

  return (
    <div
      className="reservation-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) {
          onClose();
        }
      }}
    >
      <section
        className="reservation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-modal-title"
      >
        <header className="reservation-modal__header">
          <div>
            <h2 id="reservation-modal-title">Booking details</h2>
            <ReservationStatusBadge status={reservation.status} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close booking details"
            className="reservation-icon-button"
          >
            <X size={22} />
          </button>
        </header>

        <div className="reservation-modal__body">
          <section>
            <h3>Guest information</h3>

            <p>
              <strong>{guestName}</strong>
            </p>

            <p>
              <Mail size={16} />
              <a href={`mailto:${reservation.guestEmail}`}>
                {reservation.guestEmail}
              </a>
            </p>

            {reservation.guestPhone && (
              <p>
                <Phone size={16} />
                <a href={`tel:${reservation.guestPhone}`}>
                  {reservation.guestPhone}
                </a>
              </p>
            )}
          </section>

          <section>
            <h3>Stay information</h3>

            <p>
              <CalendarDays size={16} />
              Check-in: {formatDate(reservation.startDate)}
            </p>

            <p>
              <CalendarDays size={16} />
              Check-out: {formatDate(reservation.endDate)}
            </p>

            <p>
              <Users size={16} />
              {reservation.adults} adults, {reservation.children} children
            </p>
          </section>

          <section>
            <h3>Payment information</h3>

            <dl className="reservation-amounts">
              {reservation.pricingDetails && (
                <>
                  <div>
                    <dt>
                      Base accommodation ({reservation.pricingDetails.nights}{" "}
                      nights, up to {reservation.pricingDetails.baseGuests}{" "}
                      guests)
                    </dt>
                    <dd>
                      {formatReservationAmount(
                        reservation.pricingDetails.baseRate,
                        reservation.currency,
                      )}
                    </dd>
                  </div>

                  {reservation.pricingDetails.extraGuests > 0 && (
                    <div>
                      <dt>
                        Additional guests (
                        {reservation.pricingDetails.extraGuests}
                        {" × "}
                        {formatReservationAmount(
                          reservation.pricingDetails.extraGuestFee,
                          reservation.currency,
                        )}
                        )
                      </dt>
                      <dd>
                        {formatReservationAmount(
                          reservation.pricingDetails.extraGuestAmount,
                          reservation.currency,
                        )}
                      </dd>
                    </div>
                  )}
                </>
              )}

              <div
                className={
                  reservation.pricingDetails
                    ? "reservation-amounts__subtotal"
                    : undefined
                }
              >
                <dt>Accommodation total</dt>
                <dd>
                  {formatReservationAmount(
                    reservation.accommodationAmount,
                    reservation.currency,
                  )}
                </dd>
              </div>

              <div>
                <dt>Tourist tax</dt>
                <dd>
                  {formatReservationAmount(
                    reservation.touristTaxAmount,
                    reservation.currency,
                  )}
                </dd>
              </div>

              <div>
                <dt>Extras</dt>
                <dd>
                  {formatReservationAmount(
                    reservation.extraAmount,
                    reservation.currency,
                  )}
                </dd>
              </div>

              <div className="reservation-amounts__total">
                <dt>Total</dt>
                <dd>
                  {formatReservationAmount(
                    reservation.totalAmount,
                    reservation.currency,
                  )}
                </dd>
              </div>
            </dl>

            {reservation.pricingStatus === "manual" && (
              <p className="reservation-pricing-notice">
                Pricing requires manual review.
              </p>
            )}
          </section>

          {reservation.notes && (
            <section>
              <h3>Guest notes</h3>
              <p className="reservation-notes">{reservation.notes}</p>
            </section>
          )}

          <section>
            <h3>Booking information</h3>
            <p>Source: {reservation.source}</p>
            <p>Language: {reservation.language.toUpperCase()}</p>
            <p>Reference: {reservation.publicId}</p>
          </section>
        </div>

        <footer className="reservation-modal__footer">
          {pendingStatus ? (
            <div className="reservation-confirmation">
              <p>
                {pendingStatus === "confirmed"
                  ? "Confirm this booking? The dates will be reserved."
                  : "Cancel this booking? The dates will become available again unless another block applies."}
              </p>

              <div>
                <button
                  type="button"
                  className="reservation-button"
                  onClick={() => setPendingStatus(null)}
                  disabled={isSaving}
                >
                  Go back
                </button>

                <button
                  type="button"
                  className={
                    pendingStatus === "confirmed"
                      ? "reservation-button reservation-button--confirm"
                      : "reservation-button reservation-button--danger"
                  }
                  disabled={isSaving}
                  onClick={() => void handleChangeStatus()}
                >
                  {isSaving ? "Saving..." : "Yes, continue"}
                </button>
              </div>
            </div>
          ) : (
            <>
              {reservation.status !== "confirmed" && (
                <button
                  type="button"
                  className="reservation-button reservation-button--confirm"
                  disabled={isSaving}
                  onClick={() => setPendingStatus("confirmed")}
                >
                  Confirm booking
                </button>
              )}

              {reservation.status !== "cancelled" && (
                <button
                  type="button"
                  className="reservation-button reservation-button--danger"
                  disabled={isSaving}
                  onClick={() => setPendingStatus("cancelled")}
                >
                  Cancel booking
                </button>
              )}

              <button
                type="button"
                className="reservation-button"
                onClick={onClose}
                disabled={isSaving}
              >
                Close
              </button>
            </>
          )}
        </footer>
      </section>
    </div>
  );
}
