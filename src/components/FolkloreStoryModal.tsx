import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Quote, Sparkles } from 'lucide-react';
import { CulturalLocation } from '../data/culturalData';

interface FolkloreStoryModalProps {
  location: CulturalLocation | null;
  isOpen: boolean;
  onClose: () => void;
}

const FolkloreStoryModal: React.FC<FolkloreStoryModalProps> = ({
  location,
  isOpen,
  onClose
}) => {
  if (!location) return null;

  const getCountryEmoji = (country: string) => {
    const emojis = {
      Japan: '🇯🇵',
      Korea: '🇰🇷',
      Myanmar: '🇲🇲'
    };
    return emojis[country as keyof typeof emojis] || '🌍';
  };

  const getTypeEmoji = (type: string) => {
    const emojis = {
      folklore: '📚',
      myth: '⚡',
      historical: '🏛️',
      cultural: '🎭'
    };
    return emojis[type as keyof typeof emojis] || '📍';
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
              background: 'linear-gradient(135deg, #1e3c72, #2a5298)',
              borderRadius: '20px',
              maxWidth: '700px',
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
                <X size={20} />
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                <div style={{ fontSize: '40px' }}>
                  {getTypeEmoji(location.type)}
                </div>
                <div>
                  <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>
                    {location.name}
                  </h1>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', opacity: 0.8 }}>
                    <span>{getCountryEmoji(location.country)}</span>
                    <span>{location.province}, {location.country}</span>
                    <span>•</span>
                    <span style={{ textTransform: 'capitalize' }}>{location.type}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '25px', maxHeight: '60vh', overflowY: 'auto' }}>
              {/* Story Header */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                marginBottom: '20px',
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '15px',
                borderRadius: '10px'
              }}>
                <Sparkles size={24} />
                <h2 style={{ margin: 0, fontSize: '24px' }}>Folklore & Mythology</h2>
              </div>

              {/* Main Story */}
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '20px',
                borderRadius: '15px',
                marginBottom: '20px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: '15px',
                  marginBottom: '15px'
                }}>
                  <Quote size={24} style={{ opacity: 0.6, marginTop: '5px' }} />
                  <p style={{ 
                    fontSize: '18px', 
                    lineHeight: '1.8', 
                    margin: 0,
                    fontStyle: 'italic',
                    textAlign: 'justify'
                  }}>
                    {location.folklore}
                  </p>
                </div>
              </div>

              {/* Cultural Context */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px',
                  marginBottom: '15px',
                  fontSize: '20px'
                }}>
                  <BookOpen size={20} />
                  Cultural Significance
                </h3>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  padding: '15px',
                  borderRadius: '10px',
                  borderLeft: '4px solid #ffd700'
                }}>
                  <p style={{ 
                    fontSize: '16px', 
                    lineHeight: '1.6', 
                    margin: 0,
                    opacity: 0.9
                  }}>
                    {location.significance}
                  </p>
                </div>
              </div>

              {/* Additional Details */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '15px',
                marginBottom: '20px'
              }}>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  padding: '15px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '24px', marginBottom: '5px' }}>📍</div>
                  <div style={{ fontSize: '14px', opacity: 0.8 }}>Location</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                    {location.province}
                  </div>
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  padding: '15px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '24px', marginBottom: '5px' }}>🏷️</div>
                  <div style={{ fontSize: '14px', opacity: 0.8 }}>Category</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                    {location.category}
                  </div>
                </div>

                {location.year && (
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '15px',
                    borderRadius: '10px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '5px' }}>📅</div>
                    <div style={{ fontSize: '14px', opacity: 0.8 }}>Established</div>
                    <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                      {location.year}
                    </div>
                  </div>
                )}
              </div>

              {/* Coordinates */}
              <div style={{
                background: 'rgba(0, 0, 0, 0.2)',
                padding: '15px',
                borderRadius: '10px',
                fontFamily: 'monospace',
                fontSize: '14px',
                textAlign: 'center'
              }}>
                <div style={{ opacity: 0.8, marginBottom: '5px' }}>Coordinates</div>
                <div>
                  {location.coordinates[0].toFixed(6)}, {location.coordinates[1].toFixed(6)}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FolkloreStoryModal;
