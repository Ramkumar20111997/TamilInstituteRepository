import PageBanner from "../components/PageBanner";
import { gallery } from "../data/siteData";

export default function Gallery() {
    return (
        <>
            <PageBanner title="Gallery" />
            <section className="section">
                <div className="container">
                    <div className="row g-3">
                        {gallery.map((g) => (
                            <div className="col-6 col-md-4" key={g.caption}>
                                <figure className="gallery-item">
                                    <img src={g.image} alt={g.caption} />
                                    <figcaption>{g.caption}</figcaption>
                                </figure>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
