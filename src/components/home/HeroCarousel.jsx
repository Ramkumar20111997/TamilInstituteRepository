import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { heroSlides } from "../../data/siteData";

export default function HeroCarousel() {
    const [index, setIndex] = useState(0);
    const total = heroSlides.length;

    // Auto-slide every 5 seconds; restarts whenever the slide changes.
    useEffect(() => {
        const timer = setTimeout(() => setIndex((i) => (i + 1) % total), 5000);
        return () => clearTimeout(timer);
    }, [index, total]);

    const go = (step) => setIndex((index + step + total) % total);

    return (
        <section className="hero-carousel" aria-roledescription="carousel" aria-label="Highlights">
            {heroSlides.map((slide, i) => (
                <div
                    key={slide.title}
                    className={`hero-slide ${i === index ? "active" : ""}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                    aria-hidden={i !== index}
                >
                    <div className="hero-caption">
                        <h2>{slide.title}</h2>
                        <p>{slide.text}</p>
                        <Link to="/contact" className="btn-primary-site" tabIndex={i === index ? 0 : -1}>
                            Start a Journey
                        </Link>
                    </div>
                </div>
            ))}

            <button type="button" className="hero-arrow prev" onClick={() => go(-1)} aria-label="Previous slide">
                <i className="bi bi-chevron-left"></i>
            </button>
            <button type="button" className="hero-arrow next" onClick={() => go(1)} aria-label="Next slide">
                <i className="bi bi-chevron-right"></i>
            </button>

            <div className="hero-dots">
                {heroSlides.map((slide, i) => (
                    <button
                        key={slide.title}
                        type="button"
                        className={i === index ? "active" : ""}
                        onClick={() => setIndex(i)}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
