import PageBanner from "../components/PageBanner";
import { about, facilities, messages } from "../data/siteData";

export default function About() {
    return (
        <>
            <PageBanner title="About Us" />

            <section className="section" id="history">
                <div className="container">
                    <h2 className="section-title">Our History</h2>
                    <p className="lead-text">{about.text}</p>
                </div>
            </section>

            <section className="section section-alt" id="vision">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="info-card">
                                <i className="bi bi-eye"></i>
                                <h4>Our Vision</h4>
                                <p>To be the most trusted institute in Tamil Nadu for career-focused education.</p>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="info-card">
                                <i className="bi bi-bullseye"></i>
                                <h4>Our Mission</h4>
                                <p>To provide affordable, high-quality coaching with personal attention for every student.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="team">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Our Team</h2>
                    <div className="row g-4">
                        {messages.map((m) => (
                            <div className="col-md-4" key={m.title}>
                                <div className="message-card">
                                    <img src={m.image} alt="" />
                                    <h4>{m.title.replace("'s Message", "")}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt" id="facilities">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Facilities</h2>
                    <div className="row g-4">
                        {facilities.map((f) => (
                            <div className="col-sm-6 col-lg-3" key={f.title}>
                                <div className="info-card">
                                    <i className={`bi ${f.icon}`}></i>
                                    <h4>{f.title}</h4>
                                    <p>{f.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
