import type { RequestHandler } from "express";

import { createReview, getPublicReviews } from "../../services/reviews.service";

export const listPublicReviews: RequestHandler = async (_req, res, next) => {
  try {
    const reviews = await getPublicReviews();

    return res.status(200).json({
      reviews,
    });
  } catch (error) {
    return next(error);
  }
};

export const submitReview: RequestHandler = async (req, res, next) => {
  try {
    const { name, title, content, language } = req.body;

    const review = await createReview({
      name,
      title,
      content,
      language,
      visible: false,
      notifyAdmin: true,
    });

    return res.status(201).json({
      review,
    });
  } catch (error) {
    return next(error);
  }
};
