// components/WhyUs.js
import React from 'react';
import '../styles/WhyUs.css';

function WhyUs() {
    const features = [
        { icon: "🌍", title: "Global Network", desc: "Partnerships with 500+ companies worldwide" },
        { icon: "🎯", title: "Local Expertise", desc: "Deep understanding of local job markets" },
        { icon: "⚡", title: "Fast Placement", desc: "Average placement time of 2 weeks" },
        { icon: "💼", title: "Career Coaching", desc: "Personalized interview and resume prep" }
    ];

    return (
        <section className="why-us" id="why-us">
            <div className="container">
                <h2 className="section-title">Why Choose Us?</h2>
                <p className="section-subtitle">Your bridge to local and international careers</p>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default WhyUs;