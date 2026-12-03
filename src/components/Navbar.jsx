import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navMenu } from "../data/siteData";

const logoUrl = `${import.meta.env.BASE_URL}tamizh-logo.png`;

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const closeAll = () => {
        setMenuOpen(false);
        setOpenDropdown(null);
    };

    return (
        <nav className="site-nav" aria-label="Main navigation">
            <div className="site-nav-inner">
                <Link to="/" className="site-brand" onClick={closeAll}>
                    <img src={logoUrl} alt="Tamizh Institute home" className="site-logo" />
                </Link>

                <button
                    type="button"
                    className="nav-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="main-menu"
                    aria-label="Toggle menu"
                    onClick={() => {
                        if (menuOpen) closeAll();
                        else setMenuOpen(true);
                    }}
                >
                    <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true"></i>
                </button>

                <ul id="main-menu" className={`site-nav-links ${menuOpen ? "open" : ""}`}>
                    {navMenu.map((item) =>
                        item.children ? (
                            <li
                                key={item.label}
                                className={`has-dropdown ${openDropdown === item.label ? "show" : ""}`}
                                onPointerEnter={(event) => {
                                    if (!menuOpen && event.pointerType === "mouse") {
                                        setOpenDropdown(item.label);
                                    }
                                }}
                                onPointerLeave={(event) => {
                                    if (!menuOpen && event.pointerType === "mouse") {
                                        setOpenDropdown(null);
                                    }
                                }}
                            >
                                <button
                                    type="button"
                                    aria-expanded={openDropdown === item.label}
                                    onClick={() =>
                                        setOpenDropdown(openDropdown === item.label ? null : item.label)
                                    }
                                >
                                    {item.label} <i className="bi bi-chevron-down small" aria-hidden="true"></i>
                                </button>
                                <ul className="nav-dropdown">
                                    {item.children.map((child) => (
                                        <li key={child.label}>
                                            <Link to={child.to} onClick={closeAll}>{child.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ) : (
                            <li key={item.label}>
                                <NavLink to={item.to} end onClick={closeAll}>{item.label}</NavLink>
                            </li>
                        )
                    )}
                </ul>
            </div>
        </nav>
    );
}
