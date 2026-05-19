// components/Pricing.js
import React, { useState } from 'react';
import '../styles/Pricing.css';

function Pricing() {
    const [isAnnual, setIsAnnual] = useState(false);

    const plans = [
        { name: "Basic", price: { monthly: 49, annual: 490 }, features: ["Job search assistance", "Resume review", "Local job listings", "Email support"] },
        { name: "Professional", price: { monthly: 99, annual: 990 }, features: ["Everything in Basic", "Interview coaching", "International job listings", "Priority support", "Visa guidance"] },
        { name: "Executive", price: { monthly: 199, annual: 1990 }, features: ["Everything in Professional", "1-on-1 career coaching", "Relocation assistance", "24/7 dedicated support", "Guaranteed placement"] }
    ];

    return (
        <section className="pricing">
            <div className="container">
                <h2 className="section-title">Simple, Transparent Pricing</h2>
                <p className="section-subtitle">Choose the plan that fits your career goals</p>

                <div className="pricing-toggle">
                    <span className={!isAnnual ? "active" : ""}>Monthly</span>
                    <label className="switch">
                        <input type="checkbox" checked={isAnnual} onChange={() => setIsAnnual(!isAnnual)} />
                        <span className="slider round"></span>
                    </label>
                    <span className={isAnnual ? "active" : ""}>Annual <small>(Save 15%)</small></span>
                </div>

                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <div className="pricing-card" key={index}>
                            <h3>{plan.name}</h3>
                            <div className="price">
                                <span className="currency">$</span>
                                <span className="amount">{isAnnual ? plan.price.annual : plan.price.monthly}</span>
                                <span className="period">/{isAnnual ? "year" : "month"}</span>
                            </div>
                            <ul className="features-list">
                                {plan.features.map((feature, i) => (
                                    <li key={i}>✓ {feature}</li>
                                ))}
                            </ul>
                            <button className="pricing-button">Get Started</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Pricing;