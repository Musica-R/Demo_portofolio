import React from 'react';
import useScrollReveal from './useScrollReveal';
import '../styles/Services.css';

const services = [
    {
        id: '01',
        title: 'Talent Acquisition',
        desc: 'We go beyond job boards — proactive talent mapping, executive sourcing, and precision screening to find your ideal candidates.',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        tags: ['Executive Search', 'Headhunting', 'Screening'],
    },
    {
        id: '02',
        title: 'Leadership Training',
        desc: 'Equip your managers and executives with the skills to inspire, retain, and grow high-performing teams.',
        img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80',
        tags: ['Coaching', 'Workshops', 'Assessment'],
    },
    {
        id: '03',
        title: 'Market Analysis',
        desc: 'Data-driven compensation benchmarking and talent market intelligence to keep you competitive in the war for talent.',
        img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
        tags: ['Benchmarking', 'Analytics', 'Insights'],
    },
    {
        id: '04',
        title: 'HR Administration',
        desc: 'End-to-end HR operations management — from onboarding to payroll to compliance — so you can focus on growth.',
        img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80',
        tags: ['Payroll', 'Compliance', 'Onboarding'],
    },
];

const Services = () => {
    useScrollReveal();

    return (
        <section id="services" className="services">
            <div className="services__bg-text">SERVICES</div>
            <div className="container">
                <div className="services__header reveal">
                    <div>
                        <span className="section-label">Our Services</span>
                        <h2 className="section-title">
                            Empowering your workforce<br />
                            with <span>expert services</span>
                        </h2>
                    </div>
                    <p className="services__header-desc">
                        Comprehensive HR solutions tailored to your unique business
                        challenges and growth objectives.
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((s, i) => (
                        <div
                            key={s.id}
                            className={`services__card reveal reveal-delay-${i + 1}`}
                        >
                            <div className="services__card-img">
                                <img src={s.img} alt={s.title} />
                                <div className="services__card-overlay" />
                                <span className="services__card-num">{s.id}</span>
                            </div>
                            <div className="services__card-body">
                                <h3 className="services__card-title">{s.title}</h3>
                                <p className="services__card-desc">{s.desc}</p>
                                <div className="services__card-tags">
                                    {s.tags.map(t => (
                                        <span key={t} className="services__tag">{t}</span>
                                    ))}
                                </div>
                                <a href="#contact" className="services__card-link">
                                    Learn More
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="services__cta reveal">
                    <div className="services__cta-inner">
                        <p>HURRY — Limited consultation slots available this month</p>
                        <a href="#contact" className="btn btn-primary">
                            Get a Project In Mind?
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;