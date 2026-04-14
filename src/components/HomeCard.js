import React from 'react';

const HomeCard = ({ title, icon, color, documentCount, onClick }) => {
    return (
        <div className="home-card" onClick={onClick} style={{ borderColor: color }}>
            <div className="home-card-icon" style={{ background: color }}>
                <i className={`fas ${icon}`}></i>
            </div>
            <h3 className="home-card-title">{title}</h3>
            <p className="home-card-count">{documentCount} documents</p>
        </div>
    );
};

export default HomeCard;
