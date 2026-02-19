
import React from 'react';

const GlassCard = ({ children, className = '', style = {} }) => {
    return (
        <div
            className={`glass-card ${className}`}
            style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(15px)',
                WebkitBackdropFilter: 'blur(15px)', // Safari support
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '24px',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                color: '#fff',
                padding: '2rem',
                ...style
            }}
        >
            {children}
        </div>
    );
};

export default GlassCard;
