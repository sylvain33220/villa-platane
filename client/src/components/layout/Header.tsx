import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Baniere from "../../assets/images/baniere.webp"
import LanguageSwitcher from "../common/LanguageSwitcher";

export default function Header() {
  const { t } = useTranslation();

  return (
    <header>
      <div className="header-content">
        <img src={Baniere} alt="Villa Platane" className="baniere" />
        <NavLink to="/" aria-label="Villa Platane - Accueil">
          Villa Platane
        </NavLink>
        <nav aria-label="Navigation principale">
          <NavLink to="/">{t("navigation.home")}</NavLink>
          <NavLink to="/gite">{t("navigation.gite")}</NavLink>
          <NavLink to="/grounds">{t("navigation.grounds")}</NavLink>
          <NavLink to="/things-to-do">
            {t("navigation.thingsToDo")}
          </NavLink>
          <NavLink to="/prices">{t("navigation.prices")}</NavLink>
          <NavLink to="/booking">{t("navigation.booking")}</NavLink>
          <NavLink to="/contact">{t("navigation.contact")}</NavLink>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}