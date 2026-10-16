
import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  // Redirection de la racine
  index("./routes/RootRedirect.tsx"),

  // Pages publiques FR / EN
  route(":lang", "./layouts/PublicLanguageLayout.tsx", [
    layout("./layouts/PublicLayout.tsx", [
      index("./pages/public/HomePage.tsx"),
      route("gite", "./pages/public/GitePage.tsx"),
      route("grounds", "./pages/public/GroundsPage.tsx"),
      route("things-to-do", "./pages/public/ThingsToDoPage.tsx"),
      route("reviews", "./pages/public/ReviewsPage.tsx"),
      route("prices", "./pages/public/PricesPage.tsx"),
      route("booking", "./pages/public/BookingPage.tsx"),
      route("contact", "./pages/public/ContactPage.tsx"),
    ]),
  ]),

  // Administration
  route("admin", "./layouts/AdminLayout.tsx", [
    route("login", "./pages/admin/AdminLoginPage.tsx"),

    layout("./components/admin/AdminProtectedRoute.tsx", [
      index("./pages/admin/AdminDashboardPage.tsx"),
      route(
        "reservations",
        "./pages/admin/AdminReservationsPage.tsx",
      ),
      route("calendar", "./pages/admin/AdminCalendarPage.tsx"),
      route("prices", "./pages/admin/AdminPricingPage.tsx"),
      route("reviews", "./pages/admin/AdminReviewsPage.tsx"),
    ]),
  ]),

  // Page 404
  route("*", "./pages/NotFoundPage.tsx"),
] satisfies RouteConfig;
