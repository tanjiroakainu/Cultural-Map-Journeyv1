import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Star, MapPin } from 'lucide-react';
import { culturalLocations } from '../data/culturalData';

interface CulturalTimelineProps {
  isOpen: boolean;
  onClose: () => void;
}

const CulturalTimeline: React.FC<CulturalTimelineProps> = ({ isOpen, onClose }) => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const countries = ['Japan', 'Korea', 'Myanmar'];
  
  const getCountryColor = (country: string) => {
    const colors = {
      Japan: '#ff6b6b',
      Korea: '#4834d4',
      Myanmar: '#00b894'
    };
    return colors[country as keyof typeof colors] || '#95a5a6';
  };

  const getFilteredLocations = () => {
    let filtered = culturalLocations.filter(loc => loc.year);
    if (selectedCountry) {
      filtered = filtered.filter(loc => loc.country === selectedCountry);
    }
    return filtered.sort((a, b) => (a.year || 0) - (b.year || 0));
  };

  const getCountryEmoji = (country: string) => {
    const emojis = {
      Japan: '🇯🇵',
      Korea: '🇰🇷',
      Myanmar: '🇲🇲'
    };
    return emojis[country as keyof typeof emojis] || '🌍';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3000,
            padding: '20px'
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{
              background: 'linear-gradient(135deg, #2c3e50, #34495e)',
              borderRadius: '20px',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '80vh',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              color: 'white'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '25px',
                position: 'relative',
                backdropFilter: 'blur(10px)'
              }}
            >
              <button
                onClick={onClose}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ×
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                <Clock size={32} />
                <div>
                  <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>
                    Cultural Timeline
                  </h1>
                  <p style={{ margin: '5px 0 0 0', opacity: 0.8, fontSize: '16px' }}>
                    Historical journey through time
                  </p>
                </div>
              </div>

              {/* Country Filter */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setSelectedCountry(null)}
                  style={{
                    padding: '8px 16px',
                    border: 'none',
                    borderRadius: '20px',
                    background: selectedCountry === null ? '#3498db' : 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  🌍 All Countries
                </button>
                {countries.map(country => (
                  <button
                    key={country}
                    onClick={() => setSelectedCountry(selectedCountry === country ? null : country)}
                    style={{
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '20px',
                      background: selectedCountry === country ? getCountryColor(country) : 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    {getCountryEmoji(country)} {country}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline Content */}
            <div style={{ padding: '25px', maxHeight: '60vh', overflowY: 'auto' }}>
              <div style={{ position: 'relative' }}>
                {/* Timeline Line */}
                <div
                  style={{
                    position: 'absolute',
                    left: '20px',
                    top: '0',
                    bottom: '0',
                    width: '2px',
                    background: 'linear-gradient(to bottom, #3498db, #e74c3c, #f39c12)'
                  }}
                />

                {getFilteredLocations().map((location, index) => (
                  <motion.div
                    key={location.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{
                      position: 'relative',
                      marginBottom: '30px',
                      paddingLeft: '60px'
                    }}
                  >
                    {/* Timeline Dot */}
                    <div
                      style={{
                        position: 'absolute',
                        left: '10px',
                        top: '10px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: getCountryColor(location.country),
                        border: '4px solid white',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px'
                      }}
                    >
                      {getCountryEmoji(location.country)}
                    </div>

                    {/* Content Card */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '20px',
                        borderRadius: '15px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                        <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold' }}>
                          {location.name}
                        </h3>
                        <div style={{
                          background: getCountryColor(location.country),
                          padding: '4px 12px',
                          borderRadius: '15px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {location.year}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px', fontSize: '14px', opacity: 0.8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <MapPin size={14} />
                          {location.province}, {location.country}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Star size={14} />
                          {location.type.charAt(0).toUpperCase() + location.type.slice(1)}
                        </div>
                      </div>

                      <p style={{ 
                        margin: '10px 0', 
                        lineHeight: '1.6', 
                        opacity: 0.9,
                        fontSize: '14px'
                      }}>
                        {location.description}
                      </p>

                      <div style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontStyle: 'italic',
                        opacity: 0.8
                      }}>
                        {location.folklore.substring(0, 150)}...
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CulturalTimeline;
