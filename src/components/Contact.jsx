// components/Contact.js
import React, { useState } from 'react';
import '../styles/Contact.css';

function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will contact you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section className="contact">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="section-subtitle">Ready to take the next step? We're here to help.</p>
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <div className="info-item">
                            <span className="info-icon">📍</span>
                            <div>
                                <h4>Visit Us</h4>
                                <p>123 Career Avenue, Business District, New York, NY 10001</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <span className="info-icon">📞</span>
                            <div>
                                <h4>Call Us</h4>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <span className="info-icon">✉️</span>
                            <div>
                                <h4>Email Us</h4>
                                <p>careers@hrconnect.com</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <span className="info-icon">⏰</span>
                            <div>
                                <h4>Working Hours</h4>
                                <p>Mon-Fri: 9am - 6pm | Sat: 10am - 2pm</p>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
                        <select name="interest" onChange={handleChange} required>
                            <option value="">I'm interested in...</option>
                            <option>Local Job Placement</option>
                            <option>International Job Placement</option>
                            <option>Career Coaching</option>
                            <option>Partnership Opportunities</option>
                        </select>
                        <textarea name="message" placeholder="Your Message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
                        <button type="submit" className="submit-button">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Contact;