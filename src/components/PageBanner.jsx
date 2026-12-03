import { Link } from "react-router-dom";

export default function PageBanner({ title }) {
    return (
        <section className="page-banner">
            <h1>{title}</h1>
            <p><Link to="/">Home</Link> / {title}</p>
        </section>
    );
}
