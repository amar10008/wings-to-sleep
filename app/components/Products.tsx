import Image from "next/image";

type Accent = "blue" | "yellow" | "red";

interface Product {
    id: string;
    name: string;
    tagline: string;
    description: string;
    price: string;
    accent: Accent;
    image: string;
}

const products: Product[] = [
    {
        id: "dream-mattress",
        name: "Dream Mattress",
        tagline: "Engineered stillness.",
        description:
            "Zero bounce. Zero sag. The kind of quiet your spine has been filing complaints about for years.",
        price: "₹58,999",
        accent: "blue",
        image: "/images/dream-mattress.png",
    },
    {
        id: "cloud-pillow",
        name: "Cloud Pillow",
        tagline: "Altitude, without the jet lag.",
        description:
            "Cools on contact, holds its shape all night. Built for heads that overthink at 2am.",
        price: "₹6,499",
        accent: "yellow",
        image: "/images/cloud-pillow.png",
    },
    {
        id: "night-kit",
        name: "Night Kit",
        tagline: "A ritual, bottled.",
        description:
            "Eye mask, herbal spray, and a tea that has never once given anyone wings. On purpose.",
        price: "₹2,999",
        accent: "red",
        image: "/images/night-kit.png",
    },
];

function WingIcon() {
    return (
        <svg
            className="product-wing"
            viewBox="0 0 64 40"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M2 34C14 30 22 20 26 4C28 16 26 26 18 34C12 38 6 37 2 34Z"
                fill="currentColor"
            />
            <path
                d="M62 34C50 30 42 20 38 4C36 16 38 26 46 34C52 38 58 37 62 34Z"
                fill="currentColor"
            />
        </svg>
    );
}

export default function Products() {
    return (
        <section className="products" id="products">
            <div className="products-glow" aria-hidden="true" />

            <div className="products-header">
                <p className="section-eyebrow">THE LINEUP</p>

                <h2>
                    GEAR FOR
                    <span> GOING UNDER</span>
                </h2>

                <p className="products-subhead">
                    Three ways to stop fighting your pillow and start winning at
                    nothing, all night long.
                </p>
            </div>

            <div className="products-grid">
                {products.map((product, index) => (
                    <article
                        key={product.id}
                        className={`product-card accent-${product.accent}`}
                        style={{ "--stagger": index } as React.CSSProperties}
                    >
                        <div className="product-media">
                            <Image
                                src={product.image}
                                alt={product.name}
                                className="product-image"
                                fill
                                sizes="(max-width: 900px) 100vw, 33vw"
                            />

                            <WingIcon />
                        </div>

                        <div className="product-body">
                            <h3>{product.name}</h3>

                            <p className="product-tagline">{product.tagline}</p>

                            <p className="product-description">
                                {product.description}
                            </p>

                            <div className="product-footer">
                                <span className="product-price">{product.price}</span>

                                <a href="#" className="product-cta">
                                    Rest Easy <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}