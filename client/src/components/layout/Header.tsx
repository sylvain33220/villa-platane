import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import logo from "../../assets/images/logo_arbre.webp";
import LanguageSwitcher from "../common/LanguageSwitcher";
import Navigation from "./Navigation";

import "../../styles/header.css";

export default function Header() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsMenuOpen((previous) => !previous);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header__content">
        <NavLink
          to="/"
          className="site-header__brand"
          aria-label={t("header.homeAriaLabel")}
          onClick={handleCloseMenu}
        >
          <img
            src={logo}
            alt=""
            className="site-header__logo"
          />

          <span className="site-header__title">
            Villa Platane
          </span>
        </NavLink>

        <div className="site-header__actions">
          <LanguageSwitcher />

          <button
            type="button"
            className="site-header__burger"
            aria-label={
              isMenuOpen
                ? t("navigation.closeMenu")
                : t("navigation.openMenu")
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={handleToggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-navigation ${
          isMenuOpen ? "mobile-navigation--open" : ""
        }`}
      >
        <Navigation onNavigate={handleCloseMenu} />
      </div>
    </header>
  );
}