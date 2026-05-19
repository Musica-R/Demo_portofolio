import React, { useEffect } from 'react';
import useScrollReveal from './useScrollReveal';
import '../styles/About.css';

const features = [
    'Fill short-term gaps quickly and efficiently for projects',
    'We take on the search for your mission-critical, full-time roles',
    'Simplify your operations — we manage the payroll',
];

const About = () => {
    useScrollReveal();

    return (
        <section id="about" className="about">
            <div className="container about__inner">
                <div className="about__images reveal-left">
                    <div className="about__img-main">
                        <img
                            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80"
                            alt="HR professionals"
                        />
                    </div>
                    <div className="about__img-secondary">
                        <img
                            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80"
                            alt="Team meeting"
                        />
                    </div>
                    <div className="about__exp-badge">
                        <div className="about__exp-inner">
                            <span className="exp-number">25</span>
                            <span className="exp-label">Years of Experience</span>
                        </div>
                    </div>
                    <div className="about__bg-decor" />
                </div>

                <div className="about__content">
                    <div className="reveal">
                        <span className="section-label">About Us</span>
                        <h2 className="section-title">
                            Leading the future of<br />
                            <span>HR & Talent Solutions</span>
                        </h2>
                    </div>

                    <p className="about__desc reveal reveal-delay-1">
                        We are more than a staffing agency — we are your strategic partner
                        in building a thriving organization. With over 25 years of expertise,
                        we've helped 500+ companies unlock their full workforce potential.
                    </p>

                    <div className="about__pillars reveal reveal-delay-2">
                        <div className="about__pillar">
                            <div className="pillar-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                </svg>
                            </div>
                            <div>
                                <strong>Workforce Planning & Strategy</strong>
                                <p>Future-proof your organization with data-driven workforce planning.</p>
                            </div>
                        </div>
                        <div className="about__pillar">
                            <div className="pillar-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <strong>Cost-Effective HR Support</strong>
                                <p>Maximize value with our flexible, scalable HR solutions.</p>
                            </div>
                        </div>
                    </div>

                    <ul className="about__features reveal reveal-delay-3">
                        {features.map((f, i) => (
                            <li key={i} className="about__feature">
                                <span className="feature-check">✓</span>
                                {f}
                            </li>
                        ))}
                    </ul>

                    <a href="#contact" className="btn btn-primary reveal reveal-delay-4">
                        Discover More
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default About;