import { useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Header/header";
import GridMenu from "./Header/GridMenu";

export default function Layout() {

    const [showGrid, setShowGrid] = useState(false);

    const handleAppsClick = () => {
    setShowGrid((prev) => !prev); // toggle visibility
  };

    return (
        <>
            <Navbar onAppsClick={handleAppsClick} />
            <GridMenu visible={showGrid}/>
            <main style={{ display: showGrid ? 'none' : 'block' }}>
                <Outlet />
            </main>
            <footer style={{ display: showGrid ? 'none' : 'block' }}>
                <Footer />
            </footer>
        </>
    )
}
