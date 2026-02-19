
import React, { useState } from 'react';
import WeatherDashboard from './components/WeatherDashboard';
import HistoryView from './components/HistoryView';
import GlassCard from './components/GlassCard';
import { weatherService } from './services/weatherService';

function App() {
  const [view, setView] = useState('current'); // 'current', 'history', 'features'
  const [features, setFeatures] = useState([]);

  const handleFeatures = async () => {
    if (view === 'features') {
      setView('current');
      return;
    }
    const feats = await weatherService.getAllFeatures();
    setFeatures(feats);
    setView('features');
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh', // Ensure it takes full height but can grow
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center', // Center horizontally
      // justifyContent: 'center', // REMOVED to allow content to flow naturally if taller than screen
      padding: '2rem 1rem', // Add vertical padding for better spacing
      boxSizing: 'border-box'
    }}>

      {/* Navigation Buttons (Floating above) */}
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          className="nav-btn"
          onClick={() => setView('current')}
          style={{
            opacity: view === 'current' ? 1 : 0.6,
            transform: view === 'current' ? 'scale(1.1)' : 'scale(1)'
          }}
        >
          Current
        </button>
        <button
          className="nav-btn"
          onClick={() => setView('history')}
          style={{
            opacity: view === 'history' ? 1 : 0.6,
            transform: view === 'history' ? 'scale(1.1)' : 'scale(1)'
          }}
        >
          History
        </button>
        <button
          className="nav-btn"
          onClick={handleFeatures}
          style={{
            opacity: view === 'features' ? 1 : 0.6,
            transform: view === 'features' ? 'scale(1.1)' : 'scale(1)'
          }}
        >
          Features
        </button>
      </div>

      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        {view === 'current' && <WeatherDashboard />}
        {view === 'history' && <HistoryView />}
        {view === 'features' && (
          <GlassCard style={{ width: '100%', maxWidth: '500px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>All Features</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {features.map((f, i) => (
                <li key={i} style={{
                  padding: '1rem',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  opacity: 0.9
                }}>
                  {f}
                </li>
              ))}
            </ul>
          </GlassCard>
        )}
      </div>

      <style>{`
        .nav-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: white;
            padding: 10px 20px;
            border-radius: 30px;
            cursor: pointer;
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            font-family: inherit;
            font-weight: 500;
        }
        .nav-btn:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}

export default App;
