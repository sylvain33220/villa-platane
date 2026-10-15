import type { RequestHandler } from "express";

import {
  deleteReview,
  getAllReviews,
  updateReview,
  getReviewByPublicId,
  createReview
} from "../../services/reviews.service";

export const listReviews: RequestHandler = async (_req, res, next) => {
  try {
    const reviews = await getAllReviews();

    return res.status(200).json({
      reviews,
    });
  } catch (error) {
    return next(error);
  }
};

export const patchReview: RequestHandler = async (req, res, next) => {
  try {
    const publicId = (
      Array.isArray(req.params.publicId)
        ? req.params.publicId[0]
        : req.params.publicId
    ) as string;

    const review = await updateReview(publicId, req.body);

    return res.status(200).json({
      review,
    });
  } catch (error) {
    return next(error);
  }
};

export const removeReview: RequestHandler = async (req, res, next) => {
  try {
    const publicId = (
      Array.isArray(req.params.publicId)
        ? req.params.publicId[0]
        : req.params.publicId
    ) as string;

    await deleteReview(publicId);

    return res.status(200).json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};
export const findByPublicId: RequestHandler = async (req, res, next) => {
  try {
    const publicId = (
      Array.isArray(req.params.publicId)
        ? req.params.publicId[0]
        : req.params.publicId
    ) as string;

    const review = await getReviewByPublicId(publicId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    return res.status(200).json({
      review,
    });
  } catch (error) {
    return next(error);
  }
};
export const createAdminReview: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const {
      name,
      title,
      content,
      language,
      visible,
    } = req.body;

    const review = await createReview({
      name,
      title,
      content,
      language,
      visible: visible ?? false,
      notifyAdmin: false,
    });

    return res.status(201).json({
      review,
    });
  } catch (error) {
    return next(error);
  }
};
