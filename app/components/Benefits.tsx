import type { ReactNode } from "react";

type Accent = "blue" | "red" | "yellow";

interface Benefit {
    id: string;
    title: string;
    description: string;
    accent: Accent;
    top: number;
    left: number;
    labelPosition: "above" | "below";
    icon: ReactNode;
}
const icons = {
    moon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
        </svg>
    ),
    zero: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="7.5" y1="16.5" x2="16.5" y2="7.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    snow: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1.5" />
            <line x1="4.5" y1="7.5" x2="19.5" y2="16.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="19.5" y1="7.5" x2="4.5" y2="16.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    sunrise: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 18h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path
                d="M7 18a5 5 0 0 1 10 0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <line x1="12" y1="6" x2="12" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="5.5" y1="10.5" x2="7.5" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="18.5" y1="10.5" x2="16.5" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    ),
};

const benefits: Benefit[] = [
    {
        id: "deep-sleep",
        title: "Deep Sleep",
        description:
            "Not the nap kind. The kind that erases your entire to-do list from your nervous system.",
        accent: "blue",
        top: 72,
        left: 16,
        labelPosition: "above",
        icon: icons.moon,
    },
    {
        id: "zero-grogginess",
        title: "Zero Grogginess",
        description:
            "No fog, no snooze-button negotiations. You wake up like the alarm never stood a chance.",
        accent: "red",
        top: 82,
        left: 42,
        labelPosition: "above",
        icon: icons.zero,
    },
    {
        id: "cooling-comfort",
        title: "Cooling Comfort",
        description:
            "Regulates heat all night, so you're not renegotiating the blanket at 3am.",
        accent: "blue",
        top: 64,
        left: 67,
        labelPosition: "above",
        icon: icons.snow,
    },
    {
        id: "wake-refreshed",
        title: "Wake Up Refreshed",
        description:
            "Energy you didn't have to earn from a can.",
        accent: "yellow",
        top: 20,
        left: 91,
        labelPosition: "below",
        icon: icons.sunrise,
    },
];

export default function Benefits() {
    return (
        <section className="benefits" id="benefits">
            <div className="benefits-glow" aria-hidden="true" />

            <div className="benefits-header">
                <p className="section-eyebrow">THE RECOVERY CURVE</p>
                <h2>
                    NOT JUST SLEEP.
                    <span> ENGINEERED RECOVERY.</span>
                </h2>
                <p className="benefits-subhead">
                    Red Bull promised you wings. We just want you to actually lie down
                    for once.
                </p>
            </div>

            <div className="benefits-curve">
                <svg
                    className="curve-path"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M 4 42 C 10 60 14 68 16 72 C 26 78 34 84 42 82 C 52 80 60 76 67 64 C 76 50 84 34 91 20"
                        fill="none"
                        stroke="url(#curveGradient)"
                        strokeWidth="0.6"
                        strokeLinecap="round"
                    />
                    <defs>
                        <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#b5524a" stopOpacity="0.5" />
                            <stop offset="45%" stopColor="#6c7ce0" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#e8c47a" stopOpacity="0.6" />
                        </linearGradient>
                    </defs>
                </svg>

                {benefits.map((benefit) => (
                    <div
                        key={benefit.id}
                        className={`benefit-node accent-${benefit.accent} label-${benefit.labelPosition}`}
                        style={{
                            top: `${benefit.top}%`,
                            left: `${benefit.left}%`,
                        }}
                    >
                        <div className="node-dot">
                            <span className="node-icon">{benefit.icon}</span>
                        </div>
                        <div className="node-label">
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}