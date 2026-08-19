interface AddOn {
    id: string;
    name: string;
    detail: string;
    price: string;
}

const addOns: AddOn[] = [
    {
        id: "dream-mattress",
        name: "Dream Mattress",
        detail: "For those upgrading solo.",
        price: "₹58,999",
    },
    {
        id: "cloud-pillow",
        name: "Cloud Pillow",
        detail: "For heads that overthink at 2am.",
        price: "₹6,499",
    },
    {
        id: "night-kit",
        name: "Night Kit",
        detail: "The full ritual, bottled.",
        price: "₹2,999",
    },
];

const bundlePrice = "₹64,999";
const bundleOriginal = "₹68,497";

export default function CTA() {
    return (
        <section className="cta" id="get-started">
            <div className="cta-atmosphere" aria-hidden="true" />

            <div className="cta-header">
                <p className="section-eyebrow">FINAL BOARDING CALL</p>
                <h2>
                    READY TO DO
                    <span> ABSOLUTELY NOTHING?</span>
                </h2>
                <p className="cta-subhead">
                    Choose your sleep setup. Close your laptop. Let tomorrow deal with
                    itself.
                </p>
            </div>

            <div className="cta-body">
                <article className="ticket" aria-label="The Full Shutdown bundle">
                    <div className="ticket-stub">
                        <p className="ticket-brand">WINGS TO SLEEP</p>
                        <p className="ticket-label">BOARDING PASS</p>

                        <div className="ticket-fields">
                            <div className="ticket-field">
                                <span className="field-label">Passenger</span>
                                <span className="field-value">You, finally</span>
                            </div>
                            <div className="ticket-field">
                                <span className="field-label">From</span>
                                <span className="field-value">Wired</span>
                            </div>
                            <div className="ticket-field">
                                <span className="field-label">To</span>
                                <span className="field-value">Well-Rested</span>
                            </div>
                            <div className="ticket-field">
                                <span className="field-label">Gate</span>
                                <span className="field-value">Bedroom</span>
                            </div>
                            <div className="ticket-field">
                                <span className="field-label">Seat</span>
                                <span className="field-value">Reclined, obviously</span>
                            </div>
                            <div className="ticket-field">
                                <span className="field-label">Boarding</span>
                                <span className="field-value">Tonight</span>
                            </div>
                        </div>
                    </div>

                    <div className="ticket-divider" aria-hidden="true">
                        <span className="notch notch-top" />
                        <span className="notch notch-bottom" />
                    </div>

                    <div className="ticket-fare">
                        <p className="fare-name">The Full Shutdown</p>
                        <p className="fare-includes">
                            Dream Mattress + Cloud Pillow + Night Kit
                        </p>

                        <div className="fare-price">
                            <span className="price-original">{bundleOriginal}</span>
                            <span className="price-current">{bundlePrice}</span>
                        </div>

                        <a href="#" className="cta-primary">
                            GET YOUR SLEEP WINGS <span aria-hidden="true">→</span>
                        </a>
                        <p className="fare-note">
                            Free delivery. Returns accepted, though we don&rsquo;t expect
                            you&rsquo;ll want to.
                        </p>
                    </div>
                </article>

                <div className="addons">
                    <p className="addons-heading">Prefer to fly solo?</p>
                    <ul className="addons-list">
                        {addOns.map((item) => (
                            <li key={item.id} className="addon-row">
                                <div className="addon-info">
                                    <span className="addon-name">{item.name}</span>
                                    <span className="addon-detail">{item.detail}</span>
                                </div>
                                <div className="addon-action">
                                    <span className="addon-price">{item.price}</span>
                                    <a href="#" className="addon-link">
                                        Add individually
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}