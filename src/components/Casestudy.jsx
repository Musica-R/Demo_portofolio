import React, { useState } from 'react';
import useScrollReveal from './useScrollReveal';
import '../styles/CaseStudy.css';

const cases = [
    {
        tag: 'Management',
        title: 'Managed Candidate Experience & Client Relations',
        desc: 'Streamlined the hiring process for a Fortune 500, reducing time-to-hire by 40%.',
        img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80',
        results: ['40% faster hiring', '98% retention', '$2M saved'],
    },
    {
        tag: 'Strategy',
        title: 'Recommendations for Improvement',
        desc: 'Revamped HR policies for a 200-person tech firm, boosting employee satisfaction scores by 35%.',
        img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80',
        results: ['35% satisfaction increase', '20% less turnover', 'ISO certified'],
    },
    {
        tag: 'Analysis',
        title: 'Analysis of Current Practice',
        desc: 'Conducted comprehensive HR audit for a multinational, identifying key gaps and opportunities.',
        img: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&q=80',
        results: ['Full audit delivered', '15 key insights', 'ROI 320%'],
    },
    {
        tag: 'Recruitment',
        title: 'Enhance Recruiting Channel',
        desc: 'Built a diverse talent pipeline for a healthcare network, filling 150 critical roles in 90 days.',
        img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80',
        results: ['150 roles filled', '90-day turnaround', 'Diverse pipeline'],
    },
];

const CaseStudy = () => {
    useScrollReveal();
    const [active, setActive] = useState(0);

    return (
        <section id="casestudy" className="casestudy">
            <div className="container">
                <div className="casestudy__header reveal">
                    <span className="section-label">Case Study</span>
                    <h2 className="section-title">
                        Transforming challenges into<br /><span>success stories</span>
                    </h2>
                </div>

                <div className="casestudy__grid">
                    {cases.map((c, i) => (
                        <div
                            key={i}
                            className={`casestudy__card reveal reveal-delay-${(i % 4) + 1}`}
                            onMouseEnter={() => setActive(i)}
                        >
                            <div className="casestudy__card-img">
                                <img src={c.img} alt={c.title} />
                                <div className="casestudy__card-overlay" />
                                <span className="casestudy__tag">{c.tag}</span>
                            </div>
                            <div className="casestudy__card-body">
                                <h3 className="casestudy__card-title">{c.title}</h3>
                                <p className="casestudy__card-desc">{c.desc}</p>
                                <div className="casestudy__results">
                                    {c.results.map(r => (
                                        <span key={r} className="casestudy__result-pill">{r}</span>
                                    ))}
                                </div>
                                <a href="#contact" className="casestudy__link">
                                    Read More
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudy;