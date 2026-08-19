"use client";

import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            {/* Brand */}
            <div className="logo">
                WINGS TO <span>SLEEP</span>
            </div>

            {/* Navigation Links */}
            <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                <a href="#sleep-science" onClick={() => setMenuOpen(false)}>
                    Sleep Science
                </a>

                <a href="#products" onClick={() => setMenuOpen(false)}>
                    Products
                </a>

                <a href="#testimonials" onClick={() => setMenuOpen(false)}>
                    Reviews
                </a>
            </div>

            {/* CTA */}
            <a href="#get-started" className="nav-button">
                Sleep Now
            </a>

            {/* Hamburger */}
            <button
                className="hamburger"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    );
}
