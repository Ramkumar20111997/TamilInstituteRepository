import { useEffect, useRef, useState } from "react";
import { stats } from "../../data/siteData";

// Counts from 0 up to `value` once the section scrolls into view.
function Counter({ value }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        let frame;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const duration = 1500;
            const tick = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                setCount(Math.floor(progress * value));
                if (progress < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        });
        observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value]);

    return <span ref={ref}>{count.toLocaleString("en-IN")}</span>;
}

export default function StatsCounter() {
    return (
        <section className="stats-band">
            <div className="container">
                <div className="row g-4 text-center">
                    {stats.map((s) => (
                        <div className="col-6 col-md-3" key={s.label}>
                            <i className={`bi ${s.icon} stat-icon`} aria-hidden="true"></i>
                            <div className="stat-value"><Counter value={s.value} />+</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
