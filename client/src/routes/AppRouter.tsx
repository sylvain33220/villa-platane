import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import { Toaster } from "sonner";

const HomePage = lazy(() => import("../pages/public/HomePage"));
const GitePage = lazy(() => import("../pages/public/GitePage"));
const GroundsPage = lazy(() => import("../pages/public/GroundsPage"));
const ThingsToDoPage = lazy(
  () => import("../pages/public/ThingsToDoPage"),
);
const PricesPage = lazy(() => import("../pages/public/PricesPage"));
const BookingPage = lazy(() => import("../pages/public/BookingPage"));
const ContactPage = lazy(() => import("../pages/public/ContactPage"));
const ReviewsPage = lazy(() => import("../pages/public/ReviewsPage"));
const LoginPage = lazy(() => import("../pages/admin/LoginPage"));
const DashboardPage = lazy(
  () => import("../pages/admin/DashboardPage"),
);

const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/gite", element: <GitePage /> },
      { path: "/grounds", element: <GroundsPage /> },
      { path: "/things-to-do", element: <ThingsToDoPage /> },
      { path: "/reviews", element: <ReviewsPage /> },
      { path: "/prices", element: <PricesPage /> },
      { path: "/booking", element: <BookingPage /> },
      { path: "/contact", element: <ContactPage /> },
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
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default function AppRouter() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <RouterProvider router={router} />
      </Suspense>

      <Toaster
        position="top-center"
        richColors
        closeButton
        duration={3500}
        
      />
    </>
  );
}