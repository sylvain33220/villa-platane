import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import "../styles/carousel.css";

export interface CarouselImage {
  src: string;
  alt: string;
}

interface CarouselProps {
  images: CarouselImage[];
  autoPlayDelay?: number;
}

export default function Carousel({
  images,
  autoPlayDelay = 5000,
}: CarouselProps) {
  const { t } = useTranslation();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const shouldLoadImage = (index: number) => {
    if (images.length <= 3) return true;

    const previousIndex =
      (currentIndex - 1 + images.length) % images.length;

    const nextIndex = (currentIndex + 1) % images.length;

    return (
      index === currentIndex ||
      index === previousIndex ||
      index === nextIndex
    );
  };

  const intervalRef = useRef<number | null>(null);

  const handlePrevious = () => {
    setCurrentIndex((previous) =>
      previous === 0 ? images.length - 1 : previous - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((previous) =>
      previous === images.length - 1 ? 0 : previous + 1,
    );
  };

  useEffect(() => {
    if (images.length <= 1 || isPaused) {
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setCurrentIndex((previous) =>
        previous === images.length - 1 ? 0 : previous + 1,
      );
    }, autoPlayDelay);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [images.length, autoPlayDelay, isPaused]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div
      className="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="carousel__viewport">
        <div
          className="carousel__track"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              className={`carousel__slide ${
                index === currentIndex ? "carousel__slide--active" : ""
              }`}
            >
              {shouldLoadImage(index) && (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="carousel__image"
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              )}
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="carousel__control carousel__control--previous"
              onClick={handlePrevious}
              aria-label={t("carousel.previous")}
            >
              <span aria-hidden="true">‹</span>
            </button>

            <button
              type="button"
              className="carousel__control carousel__control--next"
              onClick={handleNext}
              aria-label={t("carousel.next")}
            >
              <span aria-hidden="true">›</span>
            </button>

            <div className="carousel__counter">
              {currentIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="carousel__indicators">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={`carousel__indicator ${
                index === currentIndex ? "carousel__indicator--active" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={t("carousel.goToImage", {
                number: index + 1,
              })}
              aria-current={index === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
