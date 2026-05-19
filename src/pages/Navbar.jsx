import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    {
        label: 'Services', href: '#services',
        children: [
            { label: 'Talent Acquisition', href: '#services' },
            { label: 'Leadership Training', href: '#services' },
            { label: 'Market Analysis', href: '#services' },
            { label: 'HR Administration', href: '#services' },
        ]
    },
    { label: 'Case Studies', href: '#casestudy' },
    { label: 'Pricing', href: '#pricing' },
    {
        label: 'Pages', href: '#',
        children: [
            { label: 'Our Team', href: '#team' },
            { label: 'Testimonials', href: '#testimonials' },
            { label: 'Blog & News', href: '#blog' },
            { label: 'FAQ', href: '#faq' },
        ]
    },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
            <div className="container navbar__inner">
                <a href="#hero" className="navbar__logo">
                    Work<em>force</em>
                </a>

                <nav className={`navbar__nav ${mobileOpen ? 'navbar__nav--open' : ''}`}>
                    {navLinks.map((link) => (
                        <div
                            key={link.label}
                            className="navbar__item"
                            onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <a href={link.href} className="navbar__link">
                                {link.label}
                                {link.children && (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                )}
                            </a>
                            {link.children && activeDropdown === link.label && (
                                <div className="navbar__dropdown">
                                    {link.children.map(child => (
                                        <a key={child.label} href={child.href} className="navbar__dropdown-link">
                                            {child.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <div className="navbar__actions">
                    <a href="tel:+1234567890" className="navbar__phone">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.7 15.5a19.79 19.79 0 01-3.07-8.67A2 2 0 013.6 4.7h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.91 12.4a16 16 0 006.29 6.29l.95-.95a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                        </svg>
                        (123) 777-5643
                    </a>
                    <a href="#contact" className="btn btn-primary navbar__cta">
                        Free Consultation
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>

                <button
                    className={`navbar__hamburger ${mobileOpen ? 'open' : ''}`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    <span /><span /><span />
                </button>
            </div>
        </header>
    );
};

export default Navbar;