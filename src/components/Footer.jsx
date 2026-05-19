// components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-section">
                        <h3>HR Connect</h3>
                        <p>Bridging talent with opportunities locally and globally since 2015.</p>
                    </div>
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/why-us">Why Us</Link></li>
                            <li><Link to="/team">Team</Link></li>
                            <li><Link to="/pricing">Pricing</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Services</h4>
                        <ul>
                            <li>Local Recruitment</li>
                            <li>International Placement</li>
                            <li>Career Coaching</li>
                            <li>Visa Assistance</li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Follow Us</h4>
                        <div className="social-links">
                            <a href="#">📘</a>
                            <a href="#">🐦</a>
                            <a href="#">📸</a>
                            <a href="#">💼</a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 HR Connect. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;