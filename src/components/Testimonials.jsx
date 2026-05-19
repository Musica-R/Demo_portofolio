// components/Testimonials.js
import React from 'react';
import '../styles/Testimonials.css';

function Testimonials() {
    const testimonials = [
        { name: "Emily Rodriguez", role: "Software Engineer - Canada", text: "HR Connect helped me land my dream job in Toronto within 3 weeks! Their guidance was invaluable.", rating: 5, image: "👩‍💻" },
        { name: "Raj Patel", role: "Marketing Manager - Mumbai", text: "Found an amazing local opportunity through their network. The team is incredibly supportive.", rating: 5, image: "👨‍💼" },
        { name: "Lisa Thompson", role: "Nurse - UK", text: "The visa and relocation support made moving abroad stress-free. Highly recommended!", rating: 5, image: "👩‍⚕️" }
    ];

    return (
        <section className="testimonials">
            <div className="container">
                <h2 className="section-title">Success Stories</h2>
                <p className="section-subtitle">What our candidates say about us</p>
                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div className="testimonial-card" key={index}>
                            <div className="testimonial-image">{testimonial.image}</div>
                            <div className="testimonial-content">
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-rating">
                                    {"★".repeat(testimonial.rating)}{"☆".repeat(5 - testimonial.rating)}
                                </div>
                                <h4>{testimonial.name}</h4>
                                <p className="testimonial-role">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;