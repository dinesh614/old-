import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Fooder";
import SidebarFn from "./Sidebar";

const MainLayout = () => {
  return (
    <div className="flex flex-column min-h-screen">

      {/* Header */}
      <header className="surface-card shadow-1">
        <Header />
      </header>

      {/* Middle Section */}
      <div className="flex flex-1">

        {/* Sidebar */}
        <aside>
          <SidebarFn />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-3 surface-ground">
          <Outlet />
        </main>

      </div>

      {/* Footer */}
      <footer className="surface-card shadow-1">
        <Footer />
      </footer>

    </div>
  );
};

export default MainLayout;
