import { useTranslation } from "react-i18next";
import "../../styles/global.css";
export default function HomePage() {
  const { t } = useTranslation();

  return (
    <section className="home-page">
      <h1>{t("home.title")}</h1>
      <p>{t("home.subtitle")}</p>
      <p>{t("home.description")}</p>
    </section>
  );
}