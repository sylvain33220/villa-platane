export interface Review {
  publicId: string;
  name: string;
  title: string;
  content: string;
  language: "fr" | "en" | null;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReviewInput {
  name: string;
  title: string;
  content: string;
  language?: "fr" | "en" | null;
  visible?: boolean;
}

export type UpdateReviewInput = Partial<CreateReviewInput>;

export interface AdminReviewsResponse {
  reviews: Review[];
}

export interface AdminReviewResponse {
  review: Review;
}
