import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contact } from "../data/siteData";
import "../styles/header.css";

const cityGroups = [
  ["Popular Cities", ["Delhi", "Jaipur", "Bangalore", "Chennai", "Surat", "Indore"]],
  ["Other Cities", ["Ahmedabad", "Dhanbad", "Jabalpur", "Mumbai", "Ranchi",
    "Aurangabad", "Guwahati", "Jamshedpur", "Nagpur", "Thane",
    "Bhopal", "Gwalior", "Lucknow", "Nashik"]],
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [city, setCity] = useState("");
    const trigger = useRef(null);
    const [phone] = contact.phones;

    function closePicker() {
        setOpen(false);
        trigger.current?.focus();
    }

    return (
        <header
            className="dashboard-header"
            onKeyDown={(event) => {
                if (open && event.key === "Escape") closePicker();
            }}
        >
            <div className="header-bar">
                <span className="header-institute">Tamizh Institute</span>
                <div className="header-support">
                    <div className="header-phone">
                        <span>Admission Support</span>
                        <a href={`tel:${phone.replace(/\s/g, "")}`}>
                            <i className="bi bi-telephone-fill" aria-hidden="true" />
                            {phone}
                        </a>
                    </div>
                    <a href={`mailto:${contact.email}`}>
                        <i className="bi bi-envelope" aria-hidden="true" />
                        {contact.email}
                    </a>
                </div>
                <div className="header-actions">
                    <Link to="/contact" className="header-apply" onClick={() => setOpen(false)}>
                        Apply Now
                    </Link>
                    <button
                        ref={trigger}
                        type="button"
                        className="city-toggle"
                        aria-expanded={open}
                        aria-controls="city-picker"
                        onClick={() => setOpen((visible) => !visible)}
                    >
                        {city || "Select City"}
                        <i className="bi bi-chevron-down" aria-hidden="true" />
                    </button>
                </div>
            </div>

            <div id="city-picker" className="city-picker" hidden={!open}>
                {cityGroups.map(([heading, cities]) => (
                    <section key={heading}>
                        <h2>{heading}</h2>
                        <div className="city-grid">
                            {cities.map((name) => (
                                <button key={name} type="button"
                                    onClick={() => {
                                        setCity(name);
                                        closePicker();
                                    }}>{name} 
                                </button>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </header>
    );
}
