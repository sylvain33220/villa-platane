export type ReviewLanguage = "fr" | "en";

export interface Review {
  publicId: string;
  name: string;
  title: string;
  content: string;
  language: ReviewLanguage | null;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewsListResponse {
  reviews: Review[];
}

export interface CreateReviewPayload {
  name: string;
  title: string;
  content: string;
  language?: ReviewLanguage | null;
}