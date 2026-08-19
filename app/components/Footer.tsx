interface NavLink {
    label: string;
    href: string;
}

interface SocialLink {
    label: string;
    href: string;
    icon: React.ReactNode;
}

const navLinks: NavLink[] = [
    { label: "Sleep Science", href: "#sleep-science" },
    { label: "Products", href: "#products" },
    { label: "Benefits", href: "#benefits" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

const socialLinks: SocialLink[] = [
    {
        label: "Instagram",
        href: "https://instagram.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
        ),
    },
    {
        label: "X",
        href: "https://x.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                    d="M4 4L20 20M20 4L4 20"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <line
                    x1="7.5"
                    y1="10.5"
                    x2="7.5"
                    y2="16.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <circle
                    cx="7.5"
                    cy="7.3"
                    r="0.9"
                    fill="currentColor"
                />
                <path
                    d="M11.5 16.5V12.8C11.5 11.3 12.4 10.5 13.6 10.5C14.8 10.5 15.5 11.3 15.5 12.8V16.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-fade" aria-hidden="true" />

            <div className="footer-inner">
                <div className="footer-top">
                    <div className="footer-brand">
                        <p className="brand-name">WINGS TO SLEEP</p>
                        <p className="brand-line">Gives you rest.</p>
                    </div>

                    <nav className="footer-nav" aria-label="Footer">
                        <ul>
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <ul className="footer-social" aria-label="Social media">
                        {socialLinks.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {social.icon}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-bottom">
                    <p className="footer-disclaimer">
                        Fictional concept created for a frontend design assignment. Not
                        affiliated with Red Bull GmbH.
                    </p>

                    <p className="footer-copyright">
                        © 2026 Wings to Sleep. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}