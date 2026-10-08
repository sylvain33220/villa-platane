import { Outlet } from "react-router-dom";

import Header from "../components/layout/Header";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import "../styles/app-layout.css";

export default function PublicLayout() {
  return (
    <div className="app-layout">
      <ScrollToTop />
      <Header />

      <div className="app-layout__body">
        <aside className="app-layout__sidebar">
          <Navigation />
        </aside>

        <main className="app-layout__main">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}