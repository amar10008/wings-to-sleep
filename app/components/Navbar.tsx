export default function Navbar() {
    return (
        <nav className="navbar">
            {/* Brand */}
            <div className="logo">
                WINGS TO <span>SLEEP</span>
            </div>

            {/* Navigation Links */}
            <div className="nav-links">
                <a href="#sleep-science">Sleep Science</a>
                <a href="#products">Products</a>
                <a href="#testimonials">Reviews</a>
            </div>

            {/* CTA */}
            <a href="#get-started" className="nav-button">
                Sleep Now
            </a>
        </nav>
    );
}