import React from 'react';
import './News.css';

const News = () => {
    const newsItems = [
        { date: '05 Feb 2026', title: 'เปิดตัวโซลูชัน AI ใหม่เพื่อการวิเคราะห์ข้อมูลธุรกิจ' },
        { date: '28 Jan 2026', title: 'Things Analytic รับรางวัลนวัตกรรมซอฟต์แวร์แห่งปี' },
        { date: '15 Jan 2026', title: 'เทรนด์การพัฒนา Cloud Computing ในปี 2026' }
    ];

    return (
        <section id="news" className="news-section">
            <h4 className="orange-text">ข่าวสารล่าสุด</h4>
            <h2 className="section-title">Latest Updates</h2>
            <div className="news-grid">
                {newsItems.map((item, i) => (
                    <div key={i} className="news-card">
                        <div className="news-date">{item.date}</div>
                        <h3>{item.title}</h3>
                        <a href="#" className="read-more">อ่านเพิ่มเติม →</a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default News;
