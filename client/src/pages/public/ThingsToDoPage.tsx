import { useTranslation } from "react-i18next";

import image1 from "../../assets/images/things-to-do/image1.webp";
import image2 from "../../assets/images/things-to-do/image2.webp";
import image3 from "../../assets/images/things-to-do/image3.webp";
import image4 from "../../assets/images/things-to-do/image4.webp";
import image5 from "../../assets/images/things-to-do/image5.webp";
import image6 from "../../assets/images/things-to-do/image6.webp";
import image7 from "../../assets/images/things-to-do/image7.webp";
import image8 from "../../assets/images/things-to-do/image8.webp";
import image9 from "../../assets/images/things-to-do/image9.webp";
import image10 from "../../assets/images/things-to-do/image10.webp";
import image11 from "../../assets/images/things-to-do/image11.webp";
import image12 from "../../assets/images/things-to-do/image12.webp";
import image13 from "../../assets/images/things-to-do/image13.webp";
import image14 from "../../assets/images/things-to-do/image14.webp";

import ContentCarouselPage from "../../components/ContentCarouselPage";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("thingsToDo", getSeoLanguage(params.lang));
};

export default function ThingsToDoPage() {
  const { t } = useTranslation();

  const images = [
    {
      src: image1,
      alt: t("thingsToDo.images.image1Alt"),
    },
    {
      src: image2,
      alt: t("thingsToDo.images.image2Alt"),
    },
    {
      src: image3,
      alt: t("thingsToDo.images.image3Alt"),
    },
    {
      src: image4,
      alt: t("thingsToDo.images.image4Alt"),
    },
    {
      src: image5,
      alt: t("thingsToDo.images.image5Alt"),
    },
    {
      src: image6,
      alt: t("thingsToDo.images.image6Alt"),
    },
    {
      src: image7,
      alt: t("thingsToDo.images.image7Alt"),
    },
    {
      src: image8,
      alt: t("thingsToDo.images.image8Alt"),
    },
    {
      src: image9,
      alt: t("thingsToDo.images.image9Alt"),
    },
    {
      src: image10,
      alt: t("thingsToDo.images.image10Alt"),
    },
    {
      src: image11,
      alt: t("thingsToDo.images.image11Alt"),
    },
    {
      src: image12,
      alt: t("thingsToDo.images.image12Alt"),
    },
    {
      src: image13,
      alt: t("thingsToDo.images.image13Alt"),
    },
    {
      src: image14,
      alt: t("thingsToDo.images.image14Alt"),
    },
  ];

  return (
    <ContentCarouselPage
      title={t("thingsToDo.title")}
      intro={t("thingsToDo.intro")}
      paragraphs={[
        t("thingsToDo.paragraphs.activities"),
        t("thingsToDo.paragraphs.history"),
        t("thingsToDo.paragraphs.family"),
      ]}
      images={images}
    />
  );
}
