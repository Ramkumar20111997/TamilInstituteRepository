import { Link } from "react-router-dom";
import { contact, courses, facilities, quote } from "../data/siteData";

export default function Footer() {
    return (
        <footer>
            <div className="quote-band">
                <img src="/tamizh-logo.png" alt="" />
                <p>“{quote}”</p>
            </div>

            <div className="site-footer">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-6 col-lg-3">
                            <h5>Courses</h5>
                            <ul>
                                {courses.slice(0, 5).map((c) => (
                                    <li key={c.title}><Link to="/courses">{c.title}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-6 col-lg-3">
                            <h5>Facilities</h5>
                            <ul>
                                {facilities.map((f) => (
                                    <li key={f.title}><Link to="/about#facilities">{f.title}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <h5>Contact Us</h5>
                            <ul>
                                {contact.phones.map((p) => (
                                    <li key={p}>
                                        <a href={`tel:${p.replace(/\s/g, "")}`}><i className="bi bi-telephone me-2"></i>{p}</a>
                                    </li>
                                ))}
                                <li>
                                    <a href={`mailto:${contact.email}`}><i className="bi bi-envelope me-2"></i>{contact.email}</a>
                                </li>
                                <li><i className="bi bi-geo-alt me-2"></i>{contact.address}</li>
                            </ul>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <h5>Follow Us On</h5>
                            <div className="social-links">
                                <a href={contact.facebook} aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                                <a href={contact.instagram} aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                                <a href={contact.youtube} aria-label="YouTube"><i className="bi bi-youtube"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                Copyright © {new Date().getFullYear()} Tamizh Institute. All rights reserved.
            </div>
        </footer>
    );
}
