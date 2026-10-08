import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/navigation.css";
interface NavigationProps {
  onNavigate?: () => void;
}

export default function Navigation({
  onNavigate,
}: NavigationProps) {
  const { t } = useTranslation();

  const links = [
    {
      to: "/",
      label: t("navigation.home"),
      end: true,
    },
    {
      to: "/gite",
      label: t("navigation.gite"),
    },
    {
      to: "/grounds",
      label: t("navigation.grounds"),
    },
    {
      to: "/things-to-do",
      label: t("navigation.thingsToDo"),
    },
    {
      to: "/reviews",
      label: t("navigation.reviews"),
    },
    {
      to: "/prices",
      label: t("navigation.prices"),
    },
    {
      to: "/booking",
      label: t("navigation.booking"),
    },
    {
      to: "/contact",
      label: t("navigation.contact"),
    },
  ];

  return (
    <nav
      className="main-navigation"
      aria-label={t("navigation.ariaLabel")}
    >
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