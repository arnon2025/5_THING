import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <div id="contact" style={{ background: '#0a192f', color: 'white', padding: '100px 20px' }}>
            <section className="contact-section">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h4 className="orange-text">ติดต่อเรา</h4>
                        <h2 style={{ color: 'white' }}>Get In Touch</h2>
                        <p style={{ color: '#94a3b8', marginTop: '20px', marginBottom: '40px' }}>
                            ร่วมพูดคุยกับทีมงานผู้เชี่ยวชาญของเราเพื่อเริ่มต้นโปรเจกต์ของคุณ
                        </p>
                        <div className="info-list">
                            <div className="info-item">
                                <span>📍</span>
                                <p>123 อาคารทาวเวอร์, ถนนวิภาวดีรังสิต, กรุงเทพฯ 10900</p>
                            </div>
                            <div className="info-item">
                                <span>📞</span>
                                <p>02-xxx-xxxx</p>
                            </div>
                            <div className="info-item">
                                <span>✉️</span>
                                <p>contact@thingsanalytic.co.th</p>
                            </div>
                        </div>
                    </div>
                    <form className="contact-form">
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Email Address" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Message" rows="5" required></textarea>
                        </div>
                        <button className="btn btn-primary" type="submit">ส่งข้อความ</button>
                    </form>
                </div>

                <footer className="footer">
                    <div className="footer-content">
                        <div className="footer-logo">
                            THINGS <span className="orange-text">/</span> ANALYTIC
                        </div>
                        <p>© 2026 Things Analytic Co. Ltd. All rights reserved.</p>
                    </div>
                </footer>
            </section>
        </div>
    );
};

export default Contact;
