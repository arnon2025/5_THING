import React from 'react';
import './Solutions.css';

const Solutions = () => {
    const solutions = [
        { name: 'Big Data Analytic', price: 'Advanced', features: ['Data Processing', 'Visual Analytics'] },
        { name: 'AI & Machine Learning', price: 'Smart', features: ['Predictive Modeling', 'NLP'] },
        { name: 'Cloud Enterprise', price: 'Scale', features: ['Infrastructure', 'AWS/Azure'] }
    ];

    return (
        <section id="solutions" className="solutions-section">
            <div className="text-center">
                <h4 className="orange-text">โซลูชันของเรา</h4>
                <h2 className="section-title">Industry Solutions</h2>
            </div>
            <div className="solutions-container">
                {solutions.map((sol, i) => (
                    <div key={i} className="solution-box">
                        <div className="sol-header">
                            <h3>{sol.name}</h3>
                            <div className="sol-badge">{sol.price}</div>
                        </div>
                        <ul>
                            {sol.features.map((f, j) => (
                                <li key={j}>✅ {f}</li>
                            ))}
                        </ul>
                        <button className="btn btn-secondary">ดูรายละเอียด</button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Solutions;
