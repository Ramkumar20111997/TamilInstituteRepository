import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { courses } from "../data/siteData";

export default function Courses() {
    return (
        <>
            <PageBanner title="Courses" />
            <section className="section">
                <div className="container">
                    <div className="row g-4">
                        {courses.map((c) => (
                            <div className="col-md-6 col-lg-4" key={c.title}>
                                <div className="info-card h-100">
                                    <i className={`bi ${c.icon}`}></i>
                                    <h4>{c.title}</h4>
                                    <span className="course-duration">{c.duration}</span>
                                    <p>{c.text}</p>
                                    <Link to="/contact" className="btn-primary-site btn-sm-site">Enroll Now</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
