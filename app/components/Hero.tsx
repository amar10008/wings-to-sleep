import Image from "next/image";

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <p className="hero-eyebrow">THE OTHER KIND OF BOOST</p>

                <h1>
                    GIVES YOU
                    <span> WIIINGS...</span>
                    <br />
                    TO SLEEP.
                </h1>

                <p className="hero-description">
                    Premium sleep engineered to slow you down,
                    switch you off, and help you wake up refreshed.
                </p>

                <button className="hero-button">
                    Explore the Dream →
                </button>
            </div>

            <div className="hero-visual">
                <Image
                    src="/images/sleeping-bull.png"
                    alt="Sleeping bull sleeping on a cloud"
                    className="bull-image"
                    width={650}
                    height={650}
                    priority
                />
            </div>
        </section>
    );
}