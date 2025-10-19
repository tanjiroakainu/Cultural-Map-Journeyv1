import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Star, BookOpen } from 'lucide-react';
import { CulturalLocation } from '../data/culturalData';

interface LocationDetailModalProps {
  location: CulturalLocation | null;
  isOpen: boolean;
  onClose: () => void;
}

const LocationDetailModal: React.FC<LocationDetailModalProps> = ({
  location,
  isOpen,
  onClose
}) => {
  if (!location) return null;

  const getTypeColor = (type: string) => {
    const colors = {
      folklore: '#e74c3c',
      myth: '#9b59b6',
      historical: '#f39c12',
      cultural: '#27ae60'
    };
    return colors[type as keyof typeof colors] || '#95a5a6';
  };

  const getCountryColor = (country: string) => {
    const colors = {
      Japan: '#ff6b6b',
      Korea: '#4834d4',
      Myanmar: '#00b894'
    };
    return colors[country as keyof typeof colors] || '#95a5a6';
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
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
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
              background: 'white',
              borderRadius: '20px',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '80vh',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              style={{
                background: `linear-gradient(135deg, ${getTypeColor(location.type)}, ${getCountryColor(location.country)})`,
                color: 'white',
                padding: '20px',
                position: 'relative'
              }}
            >
              <button
                onClick={onClose}
                style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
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
                <X size={20} />
              </button>
              
              <h1 style={{ margin: 0, fontSize: '28px', marginBottom: '10px' }}>
                {location.name}
              </h1>
              
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <MapPin size={16} />
                  <span>{location.province}, {location.country}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <BookOpen size={16} />
                  <span style={{ textTransform: 'capitalize' }}>{location.type}</span>
                </div>
                {location.year && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Calendar size={16} />
                    <span>{location.year}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '20px', maxHeight: '60vh', overflowY: 'auto' }}>
              {/* Image */}
              <div style={{ marginBottom: '20px' }}>
                <img
                  src={location.image}
                  alt={location.name}
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '10px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x250?text=' + location.name;
                  }}
                />
              </div>

              {/* Description */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Star size={20} />
                  About This Place
                </h3>
                <p style={{ lineHeight: '1.6', color: '#555', fontSize: '16px' }}>
                  {location.description}
                </p>
              </div>

              {/* Significance */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>Cultural Significance</h3>
                <p style={{ lineHeight: '1.6', color: '#555', fontSize: '16px' }}>
                  {location.significance}
                </p>
              </div>

              {/* Folklore */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <BookOpen size={20} />
                  Folklore & Mythology
                </h3>
                <div
                  style={{
                    background: '#f8f9fa',
                    padding: '15px',
                    borderRadius: '10px',
                    borderLeft: `4px solid ${getTypeColor(location.type)}`,
                    fontStyle: 'italic',
                    lineHeight: '1.6',
                    color: '#555'
                  }}
                >
                  {location.folklore}
                </div>
              </div>

              {/* Category */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>Category</h3>
                <span
                  style={{
                    background: getTypeColor(location.type),
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }}
                >
                  {location.category}
                </span>
              </div>

              {/* Coordinates */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>Location</h3>
                <div style={{ 
                  background: '#ecf0f1', 
                  padding: '10px', 
                  borderRadius: '8px',
                  fontFamily: 'monospace',
                  fontSize: '14px'
                }}>
                  Latitude: {location.coordinates[0].toFixed(6)}<br />
                  Longitude: {location.coordinates[1].toFixed(6)}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LocationDetailModal;
