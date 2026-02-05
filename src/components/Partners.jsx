import React from 'react';
import './Partners.css';

const Partners = () => {
    return (
        <section className="partners-section">
            <div id="clients" className="sub-section">
                <div className="text-center">
                    <h2 className="section-title">Our Clients</h2>
                    <p>เราได้รับความไว้วางใจจากองค์กรชั้นนำทั่วประเทศ</p>
                </div>
                <div className="logo-strip">
                    <div className="client-logo">Global Tech</div>
                    <div className="client-logo">Future Finance</div>
                    <div className="client-logo">Smart Retail</div>
                    <div className="client-logo">Cyber Dev</div>
                </div>
            </div>

            <div id="partners" className="sub-section" style={{ marginTop: '100px' }}>
                <div className="text-center">
                    <h2 className="section-title">Global Partners</h2>
                </div>
                <div className="logo-strip grayscale">
                    <div className="client-logo">Microsoft</div>
                    <div className="client-logo">AWS Partner</div>
                    <div className="client-logo">Google Cloud</div>
                    <div className="client-logo">IBM</div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
