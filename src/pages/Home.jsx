import { Link } from "react-router-dom";
import HeroCarousel from "../components/home/HeroCarousel";
import StatsCounter from "../components/home/StatsCounter";
import { about, contact, events, featuredEvent, founder, messages, news } from "../data/siteData";

export default function Home() {
    return (
        <>
            <HeroCarousel />

            {/* About + contact info */}
            <section className="section">
                <div className="container">
                    <div className="row g-4 align-items-stretch">
                        <div className="col-lg-7">
                            <span className="section-tag">Welcome</span>
                            <h2 className="section-title">{about.title}</h2>
                            <p className="lead-text">{about.text}</p>
                            <Link to="/contact" className="btn-primary-site">Let's Talk</Link>
                        </div>
                        <div className="col-lg-5">
                            <div className="contact-card">
                                <h4>Contact Information</h4>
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
                                <div className="social-links">
                                    <a href={contact.facebook} aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                                    <a href={contact.instagram} aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                                    <a href={contact.youtube} aria-label="YouTube"><i className="bi bi-youtube"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founder's desk */}
            <section className="section section-alt">
                <div className="container">
                    <div className="row gx-4 gy-5 align-items-center">
                        <div className="col-md-4 text-center">
                            <img src={founder.image} alt={founder.name} className="founder-img" />
                            <h5 className="founder-name">{founder.name}</h5>
                            <div className="founder-role">{founder.role}</div>
                            <div className="founder-role">{founder.org}</div>
                        </div>
                        <div className="col-md-8">
                            <span className="section-tag">Message</span>
                            <h2 className="section-title">Chairman's Desk</h2>
                            <blockquote className="founder-msg">{founder.message}</blockquote>
                        </div>
                    </div>
                </div>
            </section>

            <StatsCounter />

            {/* Messages */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-tag">Leadership</span>
                        <h2 className="section-title">Words From Our Leaders</h2>
                    </div>
                    <div className="row g-4">
                        {messages.map((m) => (
                            <div className="col-md-4" key={m.title}>
                                <div className="message-card">
                                    <img src={m.image} alt="" />
                                    <h4>{m.title}</h4>
                                    <p>{m.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-tag">What's Happening</span>
                        <h2 className="section-title">Events</h2>
                    </div>
                    <div className="row g-4">
                        {events.map((e) => (
                            <div className="col-sm-6 col-lg-3" key={e.title}>
                                <div className="event-card">
                                    <img src={e.image} alt="" />
                                    <div className="event-body">
                                        <small><i className="bi bi-calendar-event me-1"></i>{e.date}</small>
                                        <h3>{e.title}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="featured-event row g-0 mt-5">
                        <div className="col-lg-6">
                            <img src={featuredEvent.image} alt="" />
                        </div>
                        <div className="col-lg-6 featured-body">
                            <span className="section-tag">{featuredEvent.tag}</span>
                            <h3>{featuredEvent.title}</h3>
                            <p>{featuredEvent.text}</p>
                            <Link to="/gallery" className="btn-primary-site">Read More</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* News */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-tag">Updates</span>
                        <h2 className="section-title">News & Celebrations</h2>
                    </div>
                    <div className="row g-4">
                        {news.map((n) => (
                            <div className="col-lg-4" key={n.title}>
                                <div className="news-item">
                                    <img src={n.image} alt="" />
                                    <div>
                                        <small>{n.date}</small>
                                        <h5>{n.title}</h5>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
