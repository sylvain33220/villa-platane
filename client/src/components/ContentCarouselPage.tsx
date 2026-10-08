import Carousel, {
  type CarouselImage,
} from "../components/Carousel";

import "../styles/content-carousel-page.css";

interface ContentCarouselPageProps {
  title: string;
  intro: string;
  paragraphs?: string[];
  images: CarouselImage[];
}

export default function ContentCarouselPage({
  title,
  intro,
  paragraphs = [],
  images,
}: ContentCarouselPageProps) {
  return (
    <section className="content-carousel-page">
      <article className="content-carousel-card">
        <div className="content-carousel-card__content">
          <h1 className="content-carousel-card__title">
            {title}
          </h1>

          <p>{intro}</p>
        </div>

        <Carousel images={images} />

        {paragraphs.length > 0 && (
          <div className="content-carousel-card__content">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="content-carousel-card__paragraph"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}