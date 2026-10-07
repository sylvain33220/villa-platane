import type { ResultSetHeader, RowDataPacket } from "mysql2";

import { db as database } from "../config/database";
import { AppError } from "../utils/AppError";
import { notifyNewReview } from "./notifications.service";

interface ReviewRow extends RowDataPacket {
  public_id: string;
  name: string;
  title: string;
  content: string;
  language: string | null;
  visible: number;
  created_at: Date;
  updated_at: Date;
}

interface CreateReviewInput {
  name: string;
  title: string;
  content: string;
  language?: string | null;
}

interface UpdateReviewInput {
  name?: string;
  title?: string;
  content?: string;
  language?: string | null;
  visible?: boolean;
}

const mapReview = (row: ReviewRow) => ({
  publicId: row.public_id,
  name: row.name,
  title: row.title,
  content: row.content,
  language: row.language,
  visible: Boolean(row.visible),
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const getPublicReviews = async () => {
  const [rows] = await database.execute<ReviewRow[]>(
    `
      SELECT
        public_id,
        name,
        title,
        content,
        language,
        visible,
        created_at,
        updated_at
      FROM reviews
      WHERE visible = 1
      ORDER BY created_at DESC
    `,
  );

  return rows.map(mapReview);
};

export const getAllReviews = async () => {
  const [rows] = await database.execute<ReviewRow[]>(
    `
      SELECT
        public_id,
        name,
        title,
        content,
        language,
        visible,
        created_at,
        updated_at
      FROM reviews
      ORDER BY created_at DESC
    `,
  );

  return rows.map(mapReview);
};

export const createReview = async ({
  name,
  title,
  content,
  language = null,
}: CreateReviewInput) => {
  const [result] = await database.execute<ResultSetHeader>(
    `
      INSERT INTO reviews (
        public_id,
        name,
        title,
        content,
        language,
        visible
      )
      VALUES (
        UUID(),
        ?,
        ?,
        ?,
        ?,
        FALSE
      )
    `,
    [name, title, content, language],
  );

  const [rows] = await database.execute<ReviewRow[]>(
    `
      SELECT
        public_id,
        name,
        title,
        content,
        language,
        visible,
        created_at,
        updated_at
      FROM reviews
      WHERE id = ?
      LIMIT 1
    `,
    [result.insertId],
  );
  const review = mapReview(rows[0]!);
      try {
      await notifyNewReview({
        name: review.name,
        title: review.title,
        content: review.content,
        language: review.language,
      });
    } catch (error) {
      console.error(
        "Failed to send new review notification:",
        error,
      );
    }

    return review;
    };

export const updateReview = async (
  publicId: string,
  input: UpdateReviewInput,
) => {
  const fields: string[] = [];
  const values: any[] = [];

  if (input.name !== undefined) {
    fields.push("name = ?");
    values.push(input.name);
  }

  if (input.title !== undefined) {
    fields.push("title = ?");
    values.push(input.title);
  }

  if (input.content !== undefined) {
    fields.push("content = ?");
    values.push(input.content);
  }

  if (input.language !== undefined) {
    fields.push("language = ?");
    values.push(input.language);
  }

  if (input.visible !== undefined) {
    fields.push("visible = ?");
    values.push(input.visible ? 1 : 0);
  }

  if (fields.length === 0) {
    throw new AppError("No fields to update", 400);
  }

  values.push(publicId);

  const [result] = await database.execute<ResultSetHeader>(
    `
      UPDATE reviews
      SET ${fields.join(", ")}
      WHERE public_id = ?
    `,
    values,
  );

  if (result.affectedRows === 0) {
    throw new AppError("Review not found", 404);
  }

  const [rows] = await database.execute<ReviewRow[]>(
    `
      SELECT
        public_id,
        name,
        title,
        content,
        language,
        visible,
        created_at,
        updated_at
      FROM reviews
      WHERE public_id = ?
      LIMIT 1
    `,
    [publicId],
  );

  return mapReview(rows[0]!);
};

export const deleteReview = async (publicId: string) => {
  const [result] = await database.execute<ResultSetHeader>(
    `
      DELETE FROM reviews
      WHERE public_id = ?
    `,
    [publicId],
  );

  if (result.affectedRows === 0) {
    throw new AppError("Review not found", 404);
  }
};
export const getReviewByPublicId = async (publicId: string) => {
  const [rows] = await database.execute<ReviewRow[]>(
    `
      SELECT
        public_id,
        name,
        title,
        content,
        language,
        visible,
        created_at,
        updated_at
      FROM reviews
      WHERE public_id = ?
      LIMIT 1
    `,
    [publicId],
  );

  if (rows.length === 0) {
    return null;
  }
  return mapReview(rows[0]!);
};