// src/services/notifications.service.ts

import type { Reservation } from "../tools/reservations.tools";
import { sendMail } from "./mail.service";

const getAdminEmail = (): string => {
  const email = process.env.ADMIN_NOTIFICATION_EMAIL;

  if (!email) {
    throw new Error(
      "ADMIN_NOTIFICATION_EMAIL is not configured",
    );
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

  const dashboardText = dashboardUrl
    ? [
        "",
        "You can review and manage this request from your dashboard:",
        dashboardUrl,
      ]
    : [];

  const dashboardHtml = dashboardUrl
    ? `
      <p>
        <a href="${dashboardUrl}">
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
        <li><strong>Guest:</strong> ${guestName}</li>
        <li><strong>Email:</strong> ${reservation.guestEmail}</li>
        <li><strong>Phone:</strong> ${reservation.guestPhone ?? "-"}</li>
        <li><strong>Arrival:</strong> ${reservation.startDate}</li>
        <li><strong>Departure:</strong> ${reservation.endDate}</li>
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

  const dashboardText = dashboardUrl
    ? [
        "",
        "You can review and approve this review from your dashboard:",
        dashboardUrl,
      ]
    : [];

  const dashboardHtml = dashboardUrl
    ? `
      <p>
        <a href="${dashboardUrl}">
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
        <li><strong>Name:</strong> ${review.name}</li>
        <li><strong>Title:</strong> ${review.title}</li>
        <li><strong>Language:</strong> ${review.language ?? "-"}</li>
      </ul>

      <p>
        <strong>Review:</strong>
      </p>

      <p>${review.content}</p>

      <p>
        <strong>Status:</strong> awaiting approval.
      </p>

      ${dashboardHtml}
    `,
  });
};