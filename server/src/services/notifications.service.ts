// src/services/notifications.service.ts

import type { Reservation } from "../tools/reservations.tools";
import { sendMail } from "./mail.service";
import { escapeHtml } from "../tools/html.tools";
const getAdminEmail = (): string => {
  const email = process.env.ADMIN_NOTIFICATION_EMAIL;

  if (!email) {
    throw new Error("ADMIN_NOTIFICATION_EMAIL is not configured");
  }

  return email;
};

const getAdminDashboardUrl = (): string | null => {
  return process.env.ADMIN_DASHBOARD_URL ?? null;
};

export const notifyNewReservation = async (
  reservation: Reservation,
): Promise<void> => {
  const adminEmail = getAdminEmail();
  const dashboardUrl = getAdminDashboardUrl();

  const guestName =
    `${reservation.guestFirstName} ${reservation.guestLastName}`.trim();
  const safeGuestName = escapeHtml(guestName);
  const safeEmail = escapeHtml(reservation.guestEmail);
  const safePhone = escapeHtml(reservation.guestPhone ?? "-");
  const safeStartDate = escapeHtml(reservation.startDate);
  const safeEndDate = escapeHtml(reservation.endDate);
  const safeDashboardUrl = dashboardUrl
    ? escapeHtml(dashboardUrl)
    : null;
  const dashboardText = dashboardUrl
    ? [
        "",
        "You can review and manage this request from your dashboard:",
        dashboardUrl,
      ]
    : [];

  const dashboardHtml = safeDashboardUrl
    ? `
      <p>
        <a href="${safeDashboardUrl}">
          Open the Villa Platane dashboard
        </a>
      </p>
    `
    : "";

  await sendMail({
    to: adminEmail,
    subject: `New booking request - ${guestName}`,

    text: [
      "A new booking request has been received from the Villa Platane website.",
      "",
      `Guest: ${guestName}`,
      `Email: ${reservation.guestEmail}`,
      `Phone: ${reservation.guestPhone ?? "-"}`,
      `Arrival: ${reservation.startDate}`,
      `Departure: ${reservation.endDate}`,
      `Adults: ${reservation.adults}`,
      `Children: ${reservation.children}`,
      "",
      "Status: awaiting confirmation.",
      ...dashboardText,
    ].join("\n"),

    html: `
      <h2>New booking request</h2>

      <p>
        A new booking request has been received from the
        Villa Platane website.
      </p>

      <ul>
        <li><strong>Guest:</strong> ${safeGuestName}</li>
        <li><strong>Email:</strong> ${safeEmail}</li>
        <li><strong>Phone:</strong> ${safePhone}</li>
        <li><strong>Arrival:</strong> ${safeStartDate}</li>
        <li><strong>Departure:</strong> ${safeEndDate}</li>
        <li><strong>Adults:</strong> ${reservation.adults}</li>
        <li><strong>Children:</strong> ${reservation.children}</li>
      </ul>

      <p>
        <strong>Status:</strong> awaiting confirmation.
      </p>

      ${dashboardHtml}
    `,
  });
};

export interface ReviewNotificationInput {
  name: string;
  title: string;
  content: string;
  language: string | null;
}

export const notifyNewReview = async (
  review: ReviewNotificationInput,
): Promise<void> => {
  const adminEmail = getAdminEmail();
  const dashboardUrl = getAdminDashboardUrl();
  const safeName = escapeHtml(review.name);
const safeTitle = escapeHtml(review.title);
const safeContent = escapeHtml(review.content);
const safeLanguage = escapeHtml(review.language ?? "-");
const safeDashboardUrl = dashboardUrl
  ? escapeHtml(dashboardUrl)
  : null;
  const dashboardText = dashboardUrl
    ? [
        "",
        "You can review and approve this review from your dashboard:",
        dashboardUrl,
      ]
    : [];

  const dashboardHtml = safeDashboardUrl
    ? `
      <p>
        <a href="${safeDashboardUrl}">
          Open the Villa Platane dashboard
        </a>
      </p>
    `
    : "";

  await sendMail({
    to: adminEmail,
    subject: `New review awaiting approval - ${review.name}`,

    text: [
      "A new review has been submitted through the Villa Platane website.",
      "",
      `Name: ${review.name}`,
      `Title: ${review.title}`,
      `Language: ${review.language ?? "-"}`,
      "",
      review.content,
      "",
      "Status: awaiting approval.",
      ...dashboardText,
    ].join("\n"),

    html: `
      <h2>New review awaiting approval</h2>

      <p>
        A new review has been submitted through the
        Villa Platane website.
      </p>

      <ul>
        <li><strong>Name:</strong> ${safeName}</li>
        <li><strong>Title:</strong> ${safeTitle}</li>
        <li><strong>Language:</strong> ${safeLanguage}</li>
      </ul>

      <p>
        <strong>Review:</strong>
      </p>

      <p>${safeContent}</p>

      <p>
        <strong>Status:</strong> awaiting approval.
      </p>

      ${dashboardHtml}
    `,
  });
};
