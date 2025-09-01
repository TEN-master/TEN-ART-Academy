import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Header/header";
import GridMenu from "./Header/GridMenu";

export default function Layout() {
  const [showGrid, setShowGrid] = useState(false);
  const location = useLocation();

  const handleAppsClick = () => {
    setShowGrid((prev) => !prev); // toggle grid menu
  };

  // 🚀 Jab bhi route change hoga, grid menu band ho jaye
  useEffect(() => {
    setShowGrid(false);
  }, [location]);

  useEffect(() => {
    if (showGrid) {
      document.body.style.overflow = "hidden"; // disable scroll when grid open
    } else {
      document.body.style.overflow = "auto"; // enable scroll
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showGrid]);

  return (
    <>
      {/* Navbar with app icon */}
      <Navbar onAppsClick={handleAppsClick} />

      {/* Grid menu (cards) */}
      <GridMenu
        visible={showGrid}
        onClose={() => setShowGrid(false)}
      />

      {/* Yaha pe routes ka content show hoga jaise ConceptArt */}
      <main style={{ minHeight: "80vh", padding: "20px" }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer>
        <Footer />
      </footer>
    </>
  );
}


