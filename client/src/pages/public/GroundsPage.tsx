import { useTranslation } from "react-i18next";

import immage1 from "../../assets/images/grounds_img/image1.webp";
import immage2 from "../../assets/images/grounds_img/image2.webp";
import immage3 from "../../assets/images/grounds_img/image3.webp";
import immage4 from "../../assets/images/grounds_img/image4.webp";
import immage5 from "../../assets/images/grounds_img/image5.webp";
import immage6 from "../../assets/images/grounds_img/image6.webp";
import immage7 from "../../assets/images/grounds_img/image7.webp";

import ContentCarouselPage from "../../components/ContentCarouselPage";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("grounds", getSeoLanguage(params.lang));
};

export default function GroundsPage() {
  const { t } = useTranslation();

  const images = [
    {
      src: immage1,
      alt: t("grounds.images.image1Alt"),
    },
    {
      src: immage2,
      alt: t("grounds.images.image2Alt"),
    },
    {
      src: immage3,
      alt: t("grounds.images.image3Alt"),
    },
    {
      src: immage4,
      alt: t("grounds.images.image4Alt"),
    },
    {
      src: immage5,
      alt: t("grounds.images.image5Alt"),
    },
    {
      src: immage6,
      alt: t("grounds.images.image6Alt"),
    },
    {
      src: immage7,
      alt: t("grounds.images.image7Alt"),
    },
  ];

  return (
    <ContentCarouselPage
      title={t("grounds.title")}
      intro={t("grounds.intro")}
      paragraphs={[
        t("grounds.paragraphs.planeTree"),
        t("grounds.paragraphs.pool"),
        t("grounds.paragraphs.boules"),
      ]}
      images={images}
    />
  );
}
