import React from 'react';
import '../styles/Preloader.css';

const Preloader = () => (
    <div className="preloader">
        <div className="preloader__inner">
            <div className="preloader__logo">
                <span className="logo-text">Work<em>force</em></span>
            </div>
            <div className="preloader__bar">
                <div className="preloader__fill"></div>
            </div>
            <p className="preloader__text">Connecting Talent. Building Futures.</p>
        </div>
    </div>
);

export default Preloader;