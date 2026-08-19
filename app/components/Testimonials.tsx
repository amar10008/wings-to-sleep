type Accent = "blue" | "yellow" | "red";

interface Testimonial {
    id: string;
    quote: string;
    name: string;
    role: string;
    stat: string;
    accent: Accent;
    featured?: boolean;
}

const testimonials: Testimonial[] = [
    {
        id: "priya",
        quote:
            "I used to need three alarms. Now I just need one, and it feels almost rude.",
        name: "Priya Nair",
        role: "Product Designer",
        stat: "3 alarms → 1",
        accent: "blue",
        featured: true,
    },
    {
        id: "arjun",
        quote:
            "I thought the biggest upgrade was more energy. Turns out, it was better sleep.",
        name: "Arjun Mehta",
        role: "Startup Founder",
        stat: "5.5 hrs → 7.8 hrs",
        accent: "yellow",
    },
    {
        id: "sana",
        quote:
            "The first product I've bought that actively encourages me to do nothing.",
        name: "Sana Kapoor",
        role: "Resident Physician",
        stat: "0 snoozes",
        accent: "red",
    },
];

const featured = testimonials.find((t) => t.featured)!;
const supporting = testimonials.filter((t) => !t.featured);

export default function Testimonials() {
    return (
        <section className="testimonials" id="testimonials">
            <div className="testimonials-glow" aria-hidden="true" />

            <div className="testimonials-header">
                <p className="section-eyebrow">FIELD NOTES</p>
                <h2>
                    PROOF, NOT
                    <span> PROMISES.</span>
                </h2>
            </div>

            <div className="testimonials-layout">
                <article className="quote-featured">
                    <span className="quote-mark" aria-hidden="true">
                        &ldquo;
                    </span>
                    <p className="quote-text">{featured.quote}</p>
                    <footer className="quote-meta">
                        <div className="meta-person">
                            <span className="meta-name">{featured.name}</span>
                            <span className="meta-role">{featured.role}</span>
                        </div>
                        <span className="meta-stat accent-blue">{featured.stat}</span>
                    </footer>
                </article>

                <div className="quote-support-list">
                    {supporting.map((t) => (
                        <article key={t.id} className={`quote-support accent-${t.accent}`}>
                            <p className="quote-text">{t.quote}</p>
                            <footer className="quote-meta">
                                <div className="meta-person">
                                    <span className="meta-name">{t.name}</span>
                                    <span className="meta-role">{t.role}</span>
                                </div>
                                <span className="meta-stat">{t.stat}</span>
                            </footer>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}