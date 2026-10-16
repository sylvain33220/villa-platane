import { useTranslation } from "react-i18next";

import image1 from "../../assets/images/gites_img/image1.webp";
import image2 from "../../assets/images/gites_img/image2.webp";
import image3 from "../../assets/images/gites_img/image3.webp";
import image4 from "../../assets/images/gites_img/image4.webp";
import image5 from "../../assets/images/gites_img/image5.webp";
import image6 from "../../assets/images/gites_img/image6.webp";
import image7 from "../../assets/images/gites_img/image7.webp";
import image8 from "../../assets/images/gites_img/image8.webp";
import image9 from "../../assets/images/gites_img/image9.webp";
import image10 from "../../assets/images/gites_img/image10.webp";
import image11 from "../../assets/images/gites_img/image11.webp";
import image12 from "../../assets/images/gites_img/image12.webp";
import image13 from "../../assets/images/gites_img/image13.webp";

import ContentCarouselPage from "../../components/ContentCarouselPage";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("gite", getSeoLanguage(params.lang));
};
export default function GitePage() {
  const { t } = useTranslation();

  const images = [
    {
      src: image1,
      alt: t("gites.images.image1Alt"),
    },
    {
      src: image2,
      alt: t("gites.images.image2Alt"),
    },
    {
      src: image3,
      alt: t("gites.images.image3Alt"),
    },
    {
      src: image4,
      alt: t("gites.images.image4Alt"),
    },
    {
      src: image5,
      alt: t("gites.images.image5Alt"),
    },
    {
      src: image6,
      alt: t("gites.images.image6Alt"),
    },
    {
      src: image7,
      alt: t("gites.images.image7Alt"),
    },
    {
      src: image8,
      alt: t("gites.images.image8Alt"),
    },
    {
      src: image9,
      alt: t("gites.images.image9Alt"),
    },
    {
      src: image10,
      alt: t("gites.images.image10Alt"),
    },
    {
      src: image11,
      alt: t("gites.images.image11Alt"),
    },
    {
      src: image12,
      alt: t("gites.images.image12Alt"),
    },
    {
      src: image13,
      alt: t("gites.images.image13Alt"),
    },
  ];

  return (
    <ContentCarouselPage
      title={t("gites.title")}
      intro={t("gites.intro")}
      paragraphs={[
        t("gites.paragraphs.layout"),
        t("gites.paragraphs.kitchen"),
        t("gites.paragraphs.entertainment"),
        t("gites.paragraphs.families"),
        t("gites.paragraphs.reviews"),
      ]}
      images={images}
    />
  );
}
