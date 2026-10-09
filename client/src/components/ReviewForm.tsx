import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { reviewsApi } from "../api/service/reviews.api";
import type { CreateReviewPayload } from "../api/types/reviews.types";

import "../styles/review-form.css";

export default function ReviewForm() {
  const { t, i18n } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    content: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const name = formData.name.trim();
    const title = formData.title.trim();
    const content = formData.content.trim();

    if (
      name.length < 2 ||
      title.length < 2 ||
      content.length < 10
    ) {
      toast.error(t("reviews.form.validationError"));
      return;
    }

    const payload: CreateReviewPayload = {
      name,
      title,
      content,
      language: i18n.resolvedLanguage?.startsWith("en")
        ? "en"
        : "fr",
    };

    try {
      setIsSubmitting(true);

      await reviewsApi.create(payload);

      toast.success(t("reviews.form.success"), {
        id: "review-success",
        duration: 6000,
      });

      setFormData({
        name: "",
        title: "",
        content: "",
      });
    } catch (error) {
      console.error("Review submission error:", error);

      toast.error(t("reviews.form.submitError"), {
        id: "review-submit-error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="review-form"
      onSubmit={handleSubmit}
    >
      <h2 className="review-form__title">
        {t("reviews.form.title")}
      </h2>

      <p className="review-form__intro">
        {t("reviews.form.intro")}
      </p>

      <div className="review-form__fields">
        <label className="review-form__field">
          <span>{t("reviews.form.name")}</span>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            minLength={2}
            maxLength={191}
            autoComplete="name"
            required
          />
        </label>

        <label className="review-form__field">
          <span>{t("reviews.form.reviewTitle")}</span>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            minLength={2}
            maxLength={255}
            required
          />
        </label>

        <label className="review-form__field">
          <span>{t("reviews.form.content")}</span>

          <textarea
            name="content"
            rows={6}
            value={formData.content}
            onChange={handleChange}
            minLength={10}
            maxLength={5000}
            required
          />
        </label>
      </div>

      <div className="review-form__actions">
        <button
          type="submit"
          className="review-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? t("reviews.form.submitting")
            : t("reviews.form.submit")}
        </button>
      </div>
    </form>
  );
}