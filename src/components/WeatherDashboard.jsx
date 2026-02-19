
import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, CloudFog, CloudLightning, Snowflake, Moon, CloudSun, CloudMoon, Wind, Droplets, Eye } from 'lucide-react';
import GlassCard from './GlassCard';
import { weatherService } from '../services/weatherService';
import { getWeatherIconName } from '../utils/weatherCodes';
import { format } from 'date-fns';

const WeatherDashboard = () => {
    // ... (state remains same)
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchCity, setSearchCity] = useState('');

    // ... (fetchData and useEffect remain same)
    const fetchData = async (city) => {
        setLoading(true);
        const result = await weatherService.getCurrentWeather(city);
        setData(result);
        setLoading(false);
    };

    useEffect(() => {
        fetchData("London");
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchCity.trim()) {
            fetchData(searchCity);
            setSearchCity('');
        }
    };

    // Helper to get Icon component
    const getIcon = (code, isDay) => {
        const name = getWeatherIconName(code, isDay);
        switch (name) {
            case "Sun": return <Sun size={48} color="#FFD700" fill="#FFD700" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))' }} />;
            case "Moon": return <Moon size={48} color="#E0E0E0" fill="#E0E0E0" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))' }} />;
            case "CloudSun": return <CloudSun size={48} color="#FFFFFF" />;
            case "CloudMoon": return <CloudMoon size={48} color="#FFFFFF" />;
            case "Cloud": return <Cloud size={48} color="#FFFFFF" />; // Fallback
            case "CloudRain": return <CloudRain size={48} color="#A0C4FF" />;
            case "CloudFog": return <CloudFog size={48} color="#CFD8DC" />;
            case "Snowflake": return <Snowflake size={48} color="#FFFFFF" />;
            case "CloudLightning": return <CloudLightning size={48} color="#FFD700" />;
            default: return <Sun size={48} color="#FFD700" />;
        }
    };

    if (loading) return <div style={{ color: 'white' }}>Loading...</div>;

    return (
        <GlassCard style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>

            {/* Search Bar */}
            <form onSubmit={handleSearch} style={{ marginBottom: '2rem', display: 'flex', gap: '10px' }}>
                <input
                    type="text"
                    placeholder="Enter city..."
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '30px',
                        padding: '10px 20px',
                        color: 'white',
                        outline: 'none',
                        width: '100%',
                        backdropFilter: 'blur(10px)'
                    }}
                />
            </form>

            {/* Header */}
            <div style={{ marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 600, margin: 0 }}>{data.city}</h2>
                <p style={{ fontSize: '0.9rem', fontWeight: 300, letterSpacing: '1px', opacity: 0.8 }}>
                    {format(new Date(), 'EEEE, d MMMM')}
                </p>
            </div>

            {/* Main Focus */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
                <div style={{
                    background: 'rgba(255,255,255,0.15)',
                    padding: '12px',
                    borderRadius: '20px',
                    marginBottom: '1rem',
                    backdropFilter: 'blur(10px)'
                }}>
                    {getIcon(data.weatherCode, data.isDay)}
                </div>

                <h1 style={{ fontSize: '6rem', fontWeight: 700, margin: 0, lineHeight: 1 }}>
                    {data.temp}°
                </h1>
                <p style={{ fontSize: '1.5rem', fontWeight: 400, margin: '0.5rem 0' }}>{data.condition}</p>
                <p style={{ opacity: 0.7 }}>Feels like {data.feelsLike}°</p>
            </div>

            {/* Data Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', // Auto-fit for responsiveness
                gap: '1rem',
                marginTop: '2rem'
            }}>
                <GlassTile label="HUMIDITY" value={`${data.humidity}%`} icon={<Droplets size={18} />} />
                <GlassTile label="WIND SPEED" value={`${data.windSpeed} km/h`} icon={<Wind size={18} />} />
                <GlassTile label="UV INDEX" value={data.uvIndex} icon={<Sun size={18} />} />
                <GlassTile label="VISIBILITY" value={`${data.visibility} km`} icon={<Eye size={18} />} />
            </div>

        </GlassCard>
    );
};

// Sub-component for grid items to keep code clean
const GlassTile = ({ label, value, icon }) => (
    <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '0.5rem',
        border: '1px solid rgba(255,255,255,0.05)'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.5px' }}>
            {icon}
            {label}
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: 500 }}>{value}</span>
    </div>
);

export default WeatherDashboard;
