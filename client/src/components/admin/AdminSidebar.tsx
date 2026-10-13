import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarDays,
  CalendarRange,
  Euro,
  Star,
  LogOut,
  Menu,
  X,
  TreeDeciduous,
} from "lucide-react";

import { toast } from "sonner";
import { useAdminAuth } from "../../hooks/useAdminAuth";

import "../../styles/AdminSidebar.css";

const navigation = [
  {
    label: "Dashboard",
    to: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Bookings",
    to: "/admin/reservations",
    icon: CalendarDays,
  },
  {
    label: "Calendar",
    to: "/admin/calendar",
    icon: CalendarRange,
  },
  {
    label: "Prices",
    to: "/admin/prices",
    icon: Euro,
  },
  {
    label: "Reviews",
    to: "/admin/reviews",
    icon: Star,
  },
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  const { logout } = useAdminAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleLogout = async () => {
    if (isSigningOut) return;

    setIsSigningOut(true);

    try {
      await logout();

      toast.success("You have been signed out.");

      navigate("/admin/login", {
        replace: true,
      });
    } catch {
      toast.error("Unable to sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <>
      {/* Bouton menu mobile */}
      <button
        type="button"
        className="admin-mobile-menu-button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation"
        aria-expanded={isOpen}
      >
        <Menu size={24} />
      </button>

      {/* Overlay mobile */}
      {isOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`admin-sidebar ${isOpen ? "is-open" : ""}`}
        aria-label="Administration navigation"
      >
        <div className="admin-sidebar__header">
          <div className="admin-sidebar__brand">
            <TreeDeciduous size={30} />

            <div>
              <strong>Villa Platane</strong>
              <span>Administration</span>
            </div>
          </div>

          <button
            type="button"
            className="admin-sidebar__close"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>
        </div>

        <nav
          className="admin-sidebar__nav"
          aria-label="Main navigation"
        >
          {navigation.map(
            ({ label, to, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `admin-sidebar__link ${
                    isActive ? "is-active" : ""
                  }`
                }
              >
                <Icon size={21} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ),
          )}
        </nav>

        <div className="admin-sidebar__footer">
          <button
            type="button"
            className="admin-sidebar__logout"
            onClick={handleLogout}
            disabled={isSigningOut}
          >
            <LogOut size={20} aria-hidden="true" />

            <span>
              {isSigningOut ? "Signing out..." : "Sign out"}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}