// components/FAQ.js
import React, { useState } from 'react';
import '../styles/FAQ.css';

function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        { q: "Do you help with both local and international jobs?", a: "Yes! We specialize in both local job placements within your country and international opportunities abroad." },
        { q: "What countries do you place candidates in?", a: "We have partnerships in USA, Canada, UK, Australia, Germany, UAE, Singapore, and many more countries." },
        { q: "Is there a fee for job seekers?", a: "We work on a success-fee model with employers. Job seekers pay only after successful placement." },
        { q: "How long does the placement process take?", a: "Average placement time is 2-4 weeks for local jobs and 4-8 weeks for international positions." },
        { q: "Do you provide visa assistance?", a: "Yes, for international placements we provide complete visa guidance and documentation support." }
    ];

    return (
        <section className="faq">
            <div className="container">
                <h2 className="section-title">Frequently Asked Questions</h2>
                <p className="section-subtitle">Everything you need to know</p>
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div className="faq-item" key={index}>
                            <div className="faq-question" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                                <h3>{faq.q}</h3>
                                <span className="faq-icon">{openIndex === index ? "−" : "+"}</span>
                            </div>
                            {openIndex === index && (
                                <div className="faq-answer">
                                    <p>{faq.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FAQ;