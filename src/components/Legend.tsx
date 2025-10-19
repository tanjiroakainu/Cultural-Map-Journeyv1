import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Legend: React.FC = () => {
  const legendItems = [
    {
      icon: 'F',
      color: '#e74c3c',
      label: 'Folklore',
      description: 'Traditional stories and legends'
    },
    {
      icon: 'M',
      color: '#9b59b6',
      label: 'Mythology',
      description: 'Ancient myths and divine tales'
    },
    {
      icon: 'H',
      color: '#f39c12',
      label: 'Historical',
      description: 'Important historical sites'
    },
    {
      icon: 'C',
      color: '#27ae60',
      label: 'Cultural',
      description: 'Cultural heritage sites'
    }
  ];

  const countryColors = [
    { country: 'Japan', color: '#ff6b6b', icon: '🇯🇵' },
    { country: 'Korea', color: '#4834d4', icon: '🇰🇷' },
    { country: 'Myanmar', color: '#00b894', icon: '🇲🇲' },
    { country: 'China', color: '#e17055', icon: '🇨🇳' },
    { country: 'Thailand', color: '#fdcb6e', icon: '🇹🇭' },
    { country: 'Vietnam', color: '#6c5ce7', icon: '🇻🇳' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <h3 style={{ margin: '0 0 15px 0', color: '#2c3e50', fontSize: '16px' }}>
        Map Legend
      </h3>
      
      {/* Type Legend */}
      <div style={{ marginBottom: '15px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#2c3e50', fontSize: '14px' }}>
          Location Types
        </h4>
        {legendItems.map((item, index) => (
          <motion.div
            key={item.label}
            className="legend-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
          >
            <div
              className="legend-color"
              style={{
                background: item.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '12px'
              }}
            >
              {item.icon}
            </div>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#2c3e50' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '10px', color: '#7f8c8d' }}>
                {item.description}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Country Legend */}
      <div style={{ marginBottom: '15px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#2c3e50', fontSize: '14px' }}>
          Countries
        </h4>
        {countryColors.map((country, index) => (
          <motion.div
            key={country.country}
            className="legend-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
          >
            <div
              className="legend-color"
              style={{
                background: country.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}
            >
              {country.icon}
            </div>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#2c3e50' }}>
                {country.country}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Instructions */}
      <div style={{ 
        background: '#f8f9fa', 
        padding: '10px', 
        borderRadius: '8px',
        fontSize: '11px',
        color: '#555',
        lineHeight: '1.4'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
          <Star size={12} />
          <strong>Tips:</strong>
        </div>
        • Click markers for details<br />
        • Use filters to explore<br />
        • Search for specific places<br />
        • Discover folklore stories
      </div>
    </motion.div>
  );
};

export default Legend;
