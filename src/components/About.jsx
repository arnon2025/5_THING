import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-image">
                    <div className="image-overlay"></div>
                    <div className="experience-badge">
                        <span className="years">10+</span>
                        <span className="text">Years of <br /> Excellence</span>
                    </div>
                </div>
                <div className="about-text">
                    <h4 className="orange-text">เกี่ยวกับเรา</h4>
                    <h2 className="section-title">Things Analytic Co. Ltd.</h2>
                    <p className="highlight">ผู้นำด้านการพัฒนาซอฟต์แวร์และโซลูชันการวิเคราะห์ข้อมูลระดับมืออาชีพ</p>
                    <p>
                        เรามุ่งมั่นที่จะนำเสนอนวัตกรรมทางเทคโนโลยีที่ช่วยขับเคลื่อนธุรกิจของคุณให้ก้าวไกลในยุคดิจิทัล
                        ด้วยทีมผู้เชี่ยวชาญที่มีประสบการณ์สูง เราพร้อมให้คำปรึกษาและพัฒนาซอฟต์แวร์ที่ตอบโจทย์ความต้องการเฉพาะด้านอย่างแม่นยำ
                    </p>
                    <div className="about-features">
                        <div className="feature-item">
                            <div className="feature-icon">🚀</div>
                            <div>
                                <h5>Vision</h5>
                                <p>สร้างความเปลี่ยนแปลงด้วยเทคโนโลยีที่ทันสมัย</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">🎯</div>
                            <div>
                                <h5>Mission</h5>
                                <p>ส่งมอบโซลูชันที่เพิ่มประสิทธิภาพและสร้างมูลค่าเพิ่ม</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
