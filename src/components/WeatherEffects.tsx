import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface WeatherEffectsProps {
  weatherType: 'sunny' | 'rainy' | 'snowy' | 'mystical' | 'none';
  intensity: number; // 0-1
}

const WeatherEffects: React.FC<WeatherEffectsProps> = ({ weatherType, intensity }) => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
    life: number;
  }>>([]);

  useEffect(() => {
    if (weatherType === 'none' || intensity === 0) {
      setParticles([]);
      return;
    }

    const createParticle = () => {
      const baseSize = weatherType === 'snowy' ? 3 : weatherType === 'rainy' ? 1 : 2;
      return {
        id: Math.random(),
        x: Math.random() * window.innerWidth,
        y: -10,
        vx: weatherType === 'rainy' ? (Math.random() - 0.5) * 2 : (Math.random() - 0.5) * 1,
        vy: weatherType === 'snowy' ? Math.random() * 2 + 1 : Math.random() * 5 + 3,
        size: baseSize + Math.random() * 2,
        opacity: Math.random() * 0.8 + 0.2,
        life: 0
      };
    };

    const interval = setInterval(() => {
      if (Math.random() < intensity * 0.3) {
        setParticles(prev => [...prev.slice(-50), createParticle()]);
      }
    }, 50);

    const updateParticles = () => {
      setParticles(prev => 
        prev
          .map(particle => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            life: particle.life + 1,
            opacity: particle.opacity * 0.99
          }))
          .filter(particle => particle.y < window.innerHeight + 10 && particle.opacity > 0.01)
      );
    };

    const animate = () => {
      updateParticles();
      requestAnimationFrame(animate);
    };

    animate();

    return () => clearInterval(interval);
  }, [weatherType, intensity]);

  const getParticleSymbol = () => {
    switch (weatherType) {
      case 'rainy': return '💧';
      case 'snowy': return '❄️';
      case 'mystical': return '✨';
      case 'sunny': return '☀️';
      default: return '✨';
    }
  };

  const getWeatherOverlay = () => {
    if (weatherType === 'none') return null;

    const overlayStyle = {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none' as const,
      zIndex: 2
    };

    switch (weatherType) {
      case 'rainy':
        return (
          <div style={{
            ...overlayStyle,
            background: 'linear-gradient(transparent 0%, rgba(0,100,200,0.1) 100%)',
            animation: 'rain 0.5s linear infinite'
          }} />
        );
      case 'snowy':
        return (
          <div style={{
            ...overlayStyle,
            background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            animation: 'snow 2s linear infinite'
          }} />
        );
      case 'mystical':
        return (
          <div style={{
            ...overlayStyle,
            background: 'radial-gradient(circle at 50% 50%, rgba(138,43,226,0.1) 0%, transparent 70%)',
            animation: 'mystical 3s ease-in-out infinite'
          }} />
        );
      case 'sunny':
        return (
          <div style={{
            ...overlayStyle,
            background: 'radial-gradient(circle at 80% 20%, rgba(255,255,0,0.1) 0%, transparent 50%)',
            animation: 'sunshine 4s ease-in-out infinite'
          }} />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {getWeatherOverlay()}
      
      {/* Particle effects */}
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          style={{
            position: 'fixed',
            left: particle.x,
            top: particle.y,
            fontSize: `${particle.size}px`,
            opacity: particle.opacity,
            pointerEvents: 'none',
            zIndex: 3,
            color: weatherType === 'mystical' ? '#8A2BE2' : 
                   weatherType === 'snowy' ? '#FFFFFF' : 
                   weatherType === 'rainy' ? '#4169E1' : '#FFD700'
          }}
          animate={{
            rotate: [0, 360],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          {getParticleSymbol()}
        </motion.div>
      ))}

      {/* CSS Animations */}
      <style>
        {`
          @keyframes rain {
            0% { transform: translateY(-100vh); }
            100% { transform: translateY(100vh); }
          }
          
          @keyframes snow {
            0% { transform: translateY(-100vh) rotate(0deg); }
            100% { transform: translateY(100vh) rotate(360deg); }
          }
          
          @keyframes mystical {
            0%, 100% { opacity: 0.1; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.1); }
          }
          
          @keyframes sunshine {
            0%, 100% { opacity: 0.1; transform: scale(1) rotate(0deg); }
            50% { opacity: 0.2; transform: scale(1.05) rotate(180deg); }
          }
        `}
      </style>
    </>
  );
};

export default WeatherEffects;
