import React, { useEffect, useState } from 'react';
import '../styles/Hero.css';

const stats = [
    { value: '500+', label: 'Global Clients' },
    { value: '98%', label: 'Success Rate' },
    { value: '25+', label: 'Years of Experience' },
    { value: '120+', label: 'Team Members' },
];

const Hero = () => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setTimeout(() => setMounted(true), 300); }, []);

    return (
        <section id="hero" className="hero">
            <div className="hero__bg">
                <div className="hero__gradient" />
                <div className="hero__grid" />
                <div className="hero__orb hero__orb--1" />
                <div className="hero__orb hero__orb--2" />
            </div>

            <div className="container hero__inner">
                <div className={`hero__content ${mounted ? 'mounted' : ''}`}>
                    <div className="badge hero__badge">
                        <span className="badge-dot" />
                        Trusted HR Consultancy Since 1999
                    </div>

                    <h1 className="hero__title">
                        Strategic HR for<br />
                        <em>Sustainable</em> Growth
                    </h1>

                    <p className="hero__subtitle">
                        We connect visionary organizations with exceptional talent.
                        Our human-centric approach transforms your workforce into
                        your greatest competitive advantage.
                    </p>

                    <div className="hero__actions">
                        <a href="#contact" className="btn btn-primary hero__btn-main">
                            Free Consultation
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#about" className="btn btn-outline hero__btn-secondary">
                            Our Services
                        </a>
                    </div>

                    <div className="hero__stats">
                        {stats.map((s, i) => (
                            <div key={s.label} className="hero__stat" style={{ animationDelay: `${i * 0.1 + 0.6}s` }}>
                                <span className="hero__stat-value">{s.value}</span>
                                <span className="hero__stat-label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`hero__visual ${mounted ? 'mounted' : ''}`}>
                    <div className="hero__image-card">
                        <div className="hero__image-main">
                            <img
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80"
                                alt="Professional HR Team"
                            />
                            <div className="hero__image-overlay" />
                        </div>

                        <div className="hero__float-card hero__float-card--1">
                            <div className="float-icon">✓</div>
                            <div>
                                <strong>Top Talent Placed</strong>
                                <span>This month: 47 placements</span>
                            </div>
                        </div>

                        <div className="hero__float-card hero__float-card--2">
                            <div className="float-icon star">★</div>
                            <div>
                                <strong>Client Rating</strong>
                                <span>4.9 / 5.0 (2,400+ reviews)</span>
                            </div>
                        </div>

                        <div className="hero__years-badge">
                            <span className="years-num">25</span>
                            <span className="years-text">Years of<br />Excellence</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero__scroll-hint">
                <div className="scroll-mouse">
                    <div className="scroll-wheel" />
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;