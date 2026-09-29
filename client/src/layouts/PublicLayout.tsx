import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>
      <header>
        {/* Header / navigation */}
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        {/* Footer */}
      </footer>
    </>
  );
}