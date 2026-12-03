import { useState } from "react";
import PageBanner from "../components/PageBanner";
import { contact, courses } from "../data/siteData";

export default function Contact() {
    const [sent, setSent] = useState(false);

    // No backend yet — this just shows a thank-you message.
    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        e.target.reset();
    };

    return (
        <>
            <PageBanner title="Contact Us" />
            <section className="section">
                <div className="container">
                    <div className="row gx-4 gy-5">
                        <div className="col-lg-5">
                            <div className="contact-card">
                                <h4>Get in Touch</h4>
                                <ul>
                                    {contact.phones.map((p) => (
                                        <li key={p}>
                                            <i className="bi bi-telephone-fill"></i>
                                            <a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>
                                        </li>
                                    ))}
                                    <li>
                                        <i className="bi bi-envelope-fill"></i>
                                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                                    </li>
                                    <li>
                                        <i className="bi bi-geo-alt-fill"></i>
                                        <span>{contact.address}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <h2 className="section-title">Apply / Enquire Now</h2>
                            {sent && (
                                <div className="alert alert-success" role="status">
                                    Thank you! We will contact you soon.
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="name">Name</label>
                                    <input id="name" className="form-control" required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="phone">Phone</label>
                                    <input id="phone" type="tel" className="form-control" required />
                                </div>
                                <div className="col-12">
                                    <label className="form-label" htmlFor="course">Course</label>
                                    <select id="course" className="form-select">
                                        {courses.map((c) => <option key={c.title}>{c.title}</option>)}
                                    </select>
                                </div>
                                <div className="col-12">
                                    <label className="form-label" htmlFor="message">Message</label>
                                    <textarea id="message" rows="4" className="form-control"></textarea>
                                </div>
                                <div className="col-12">
                                    <button type="submit" className="btn-primary-site">Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
