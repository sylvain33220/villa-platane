import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import { Toaster } from "sonner";
import AdminAuthProvider from "../contexts/AdminAuthProvider";
import AdminProtectedRoute from "../components/admin/AdminProtectedRoute";
import { Navigate } from "react-router-dom";
import PublicLanguageLayout from "../layouts/PublicLanguageLayout";

const HomePage = lazy(() => import("../pages/public/HomePage"));
const GitePage = lazy(() => import("../pages/public/GitePage"));
const GroundsPage = lazy(() => import("../pages/public/GroundsPage"));
const ThingsToDoPage = lazy(() => import("../pages/public/ThingsToDoPage"));
const PricesPage = lazy(() => import("../pages/public/PricesPage"));
const BookingPage = lazy(() => import("../pages/public/BookingPage"));
const ContactPage = lazy(() => import("../pages/public/ContactPage"));
const ReviewsPage = lazy(() => import("../pages/public/ReviewsPage"));
const LoginPage = lazy(() => import("../pages/admin/AdminLoginPage"));
const DashboardPage = lazy(() => import("../pages/admin/AdminDashboardPage"));
const AdminCalendarPage = lazy(
  () => import("../pages/admin/AdminCalendarPage"),
);
const AdminReservationsPage = lazy(
  () => import("../pages/admin/AdminReservationsPage"),
);
const AdminReviewsPage = lazy(() => import("../pages/admin/AdminReviewsPage"));
const AdminPricingPage = lazy(() => import("../pages/admin/AdminPricingPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const router = createBrowserRouter([
  {
  path: "/",
  children: [
    {
      index: true,
      element: <Navigate to="/fr/" replace />,
    },
    {
      path: ":lang",
      element: <PublicLanguageLayout />,
      children: [
        {
          element: <PublicLayout />,
          children: [
            { index: true, element: <HomePage /> },
            { path: "gite", element: <GitePage /> },
            { path: "grounds", element: <GroundsPage /> },
            { path: "things-to-do", element: <ThingsToDoPage /> },
            { path: "reviews", element: <ReviewsPage /> },
            { path: "prices", element: <PricesPage /> },
            { path: "booking", element: <BookingPage /> },
            { path: "contact", element: <ContactPage /> },
          ],
        },
      ],
    },
  ],
},
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "", element: <DashboardPage /> },
    ],
  },
  {
    element: <AdminProtectedRoute />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: "reservations",
            element: <AdminReservationsPage />,
          },
          {
            path: "calendar",
            element: <AdminCalendarPage />,
          },
          {
            path: "prices",
            element: <AdminPricingPage />,
          },
          {
            path: "reviews",
            element: <AdminReviewsPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default function AppRouter() {
  return (
    <>
      <AdminAuthProvider>
        <Suspense fallback={<div>Loading...</div>}>
          <RouterProvider router={router} />
        </Suspense>

        <Toaster position="top-center" richColors closeButton duration={3500} />
      </AdminAuthProvider>
    </>
  );
}
