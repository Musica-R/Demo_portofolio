import React from 'react';
import useScrollReveal from './useScrollReveal';
import '../styles/HowItWorks.css';

const steps = [
    {
        num: '01',
        title: 'Requirement Analysis',
        desc: 'We discuss your business goals, hiring needs, and workforce challenges to understand your exact requirements.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
    },
    {
        num: '02',
        title: 'Strategy & Planning',
        desc: 'We craft a tailored HR strategy aligned with your business objectives and company culture.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
    },
    {
        num: '03',
        title: 'HR Services & Support',
        desc: 'We deliver seamlessly, providing ongoing support and refinement to ensure sustainable results.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
];

const HowItWorks = () => {
    useScrollReveal();

    return (
        <section id="process" className="how-it-works">
            <div className="how__bg-decor" />
            <div className="container">
                <div className="how__header reveal">
                    <span className="section-label">How It Works</span>
                    <h2 className="section-title">
                        Your success story begins<br />with <span>our process</span>
                    </h2>
                    <p className="how__subtitle">
                        A proven, transparent methodology that delivers exceptional results
                        — every single time.
                    </p>
                    <a href="#contact" className="btn btn-primary">
                        Read More
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>

                <div className="how__steps">
                    {steps.map((step, i) => (
                        <div key={step.num} className={`how__step reveal reveal-delay-${i + 1}`}>
                            <div className="how__step-num">{step.num}</div>
                            <div className="how__step-icon">{step.icon}</div>
                            <h3 className="how__step-title">{step.title}</h3>
                            <p className="how__step-desc">{step.desc}</p>
                            {i < steps.length - 1 && (
                                <div className="how__step-arrow">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;