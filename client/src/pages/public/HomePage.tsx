import { useTranslation } from "react-i18next";

import LanguageSwitcher from "../../components/common/LanguageSwitcher";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <section>
      <LanguageSwitcher />

      <h1>{t("home.title")}</h1>
      <p>{t("home.subtitle")}</p>
    </section>
  );
}