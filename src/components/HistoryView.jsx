
import React, { useEffect, useState } from 'react';
import GlassCard from './GlassCard';
import { weatherService } from '../services/weatherService';

const HistoryView = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        weatherService.getHistory("London").then(setHistory);
    }, []);

    return (
        <GlassCard style={{ width: '100%', maxWidth: '500px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>5-Day History</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {history.map((item, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        <span>{item.date}</span>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <span>{item.condition}</span>
                            <strong>{item.temp}°</strong>
                        </div>
                    </div>
                ))}
            </div>
        </GlassCard>
    );
};

export default HistoryView;
