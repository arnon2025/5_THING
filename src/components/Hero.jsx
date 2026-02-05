import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-content fade-in">
                <h4 className="orange-text">Innovating the Future of Software</h4>
                <h1>Advanced Analytics & <br /> <span className="blue-gradient">Software Solutions</span></h1>
                <p>
                    Things Analytic Co. Ltd. provide state-of-the-art software engineering
                    and data analytics to transform your business into a digital leader.
                </p>
                <div className="hero-btns">
                    <button className="btn btn-primary">Our Solutions</button>
                    <button className="btn btn-secondary" style={{ marginLeft: '15px' }}>Learn More</button>
                </div>
            </div>
            <div className="hero-visual">
                <div className="abstract-shape shape-1"></div>
                <div className="abstract-shape shape-2"></div>
                <div className="visual-card">
                    <div className="card-line"></div>
                    <div className="card-line"></div>
                    <div className="card-line short"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
