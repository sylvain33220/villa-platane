// src/services/mail.service.ts

import nodemailer from "nodemailer";

interface SendMailInput {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

const getTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 465);
  const secure = process.env.SMTP_SECURE === "true";
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !user || !password) {
    throw new Error("SMTP configuration is incomplete");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass: password,
    },
  });
};

export const sendMail = async ({
  to,
  subject,
  text,
  html,
}: SendMailInput): Promise<void> => {
  const from =
    process.env.SMTP_FROM ??
    process.env.SMTP_USER;

  if (!from) {
    throw new Error("SMTP_FROM is not configured");
  }

  const transporter = getTransporter();

  await transporter.sendMail({
    from,
    to,
    subject,
    text,
    html,
  });
};