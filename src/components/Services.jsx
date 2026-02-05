import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        { title: 'Software Development', icon: '💻', desc: 'รับพัฒนาซอฟต์แวร์ตามความต้องการ (Custom Software) ทั้ง Web และ Mobile App' },
        { title: 'IT Consulting', icon: '🤝', desc: 'บริการให้คำปรึกษาด้านเทคโนโลยีสารสนเทศเพื่อวางแผนกลยุทธ์ธุรกิจ' },
        { title: 'UX/UI Design', icon: '🎨', desc: 'ออกแบบประสบการณ์ผู้ใช้งานที่สวยงามและใช้งานง่าย' },
        { title: 'System Integration', icon: '⚙️', desc: 'บริการเชื่อมต่อระบบงานต่างๆ ให้ทำงานร่วมกันได้อย่างมีประสิทธิภาพ' }
    ];

    return (
        <section id="services" className="services-section">
            <div className="text-center">
                <h4 className="orange-text">บริการของเรา</h4>
                <h2 className="section-title">Professional Services</h2>
            </div>
            <div className="services-grid">
                {services.map((s, i) => (
                    <div key={i} className="service-card">
                        <div className="s-icon">{s.icon}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
