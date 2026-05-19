// components/Partners.js
import React from 'react';
import '../styles/Partners.css';

function Partners() {
    const partners = [
        { name: "TechCorp Global", industry: "Technology", region: "USA, India" },
        { name: "HealthFirst International", industry: "Healthcare", region: "UK, Canada" },
        { name: "Finance Leaders Ltd", industry: "Banking", region: "Singapore, Dubai" },
        { name: "EduWorld Academy", industry: "Education", region: "Australia, NZ" },
        { name: "Green Energy Solutions", industry: "Renewable Energy", region: "Germany, Denmark" },
        { name: "Retail Giants Inc", industry: "Retail", region: "France, Italy" }
    ];

    return (
        <section className="partners">
            <div className="container">
                <h2 className="section-title">Our Trusted Partners</h2>
                <p className="section-subtitle">Connecting you with top employers worldwide</p>
                <div className="partners-grid">
                    {partners.map((partner, index) => (
                        <div className="partner-card" key={index}>
                            <div className="partner-logo">{partner.name.charAt(0)}</div>
                            <h3>{partner.name}</h3>
                            <p>{partner.industry}</p>
                            <span className="partner-region">{partner.region}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Partners;