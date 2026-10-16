import { NavLink, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/navigation.css";
interface NavigationProps {
  onNavigate?: () => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const { lang } = useParams<{ lang: string }>();

const basePath = `/${lang === "en" ? "en" : "fr"}`;
  const { t } = useTranslation();

 
const links = [
  {
    to: `${basePath}/`,
    label: t("navigation.home"),
    end: true,
  },
  {
    to: `${basePath}/gite`,
    label: t("navigation.gite"),
  },
  {
    to: `${basePath}/grounds`,
    label: t("navigation.grounds"),
  },
  {
    to: `${basePath}/things-to-do`,
    label: t("navigation.thingsToDo"),
  },
  {
    to: `${basePath}/reviews`,
    label: t("navigation.reviews"),
  },
  {
    to: `${basePath}/prices`,
    label: t("navigation.prices"),
  },
  {
    to: `${basePath}/booking`,
    label: t("navigation.booking"),
  },
  {
    to: `${basePath}/contact`,
    label: t("navigation.contact"),
  },
];


  return (
    <nav className="main-navigation" aria-label={t("navigation.ariaLabel")}>
      {links.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `main-navigation__link ${
              isActive ? "main-navigation__link--active" : ""
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
