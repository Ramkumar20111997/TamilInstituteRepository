import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/dashboard.css";
import "../styles/site.css";

// Scroll to top on page change, or to the #section when the link has a hash.
function ScrollHandler() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash) {
            document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);
    return null;
}

const DashboardLayout = () => {
    return (
        <div className="site-layout">
            <ScrollHandler />
            <Header />
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default DashboardLayout;
