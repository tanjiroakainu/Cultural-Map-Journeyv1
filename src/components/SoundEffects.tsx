import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SoundEffectsProps {
  isEnabled: boolean;
  onToggle: () => void;
}

const SoundEffects: React.FC<SoundEffectsProps> = ({ isEnabled, onToggle }) => {
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);

  useEffect(() => {
    // Initialize Web Audio API
    const initAudio = async () => {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        setAudioContext(ctx);
      } catch (error) {
        console.log('Web Audio API not supported');
      }
    };

    initAudio();
  }, []);

  const playTone = (frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (!audioContext || !isEnabled) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  };

  const playClickSound = () => {
    playTone(800, 0.1, 'square');
  };

  const playHoverSound = () => {
    playTone(600, 0.05, 'sine');
  };

  const playSuccessSound = () => {
    // Play a pleasant chord
    playTone(523.25, 0.2, 'sine'); // C5
    setTimeout(() => playTone(659.25, 0.2, 'sine'), 50); // E5
    setTimeout(() => playTone(783.99, 0.2, 'sine'), 100); // G5
  };

  const playMysticalSound = () => {
    // Play a mystical arpeggio
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    notes.forEach((note, index) => {
      setTimeout(() => playTone(note, 0.3, 'sine'), index * 100);
    });
  };

  // Expose sound functions globally for use in other components
  useEffect(() => {
    (window as any).playClickSound = playClickSound;
    (window as any).playHoverSound = playHoverSound;
    (window as any).playSuccessSound = playSuccessSound;
    (window as any).playMysticalSound = playMysticalSound;
  }, [isEnabled]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      style={{
        position: 'fixed',
        top: '20px',
        left: '20px',
        zIndex: 2000
      }}
    >
      <motion.button
        onClick={() => {
          onToggle();
          playClickSound();
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onMouseEnter={playHoverSound}
        style={{
          background: isEnabled 
            ? 'linear-gradient(135deg, #4CAF50, #45a049)' 
            : 'linear-gradient(135deg, #f44336, #da190b)',
          border: 'none',
          borderRadius: '50px',
          padding: '12px 20px',
          color: 'white',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 'bold',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        {isEnabled ? '🔊' : '🔇'} 
        {isEnabled ? 'Sound ON' : 'Sound OFF'}
      </motion.button>
    </motion.div>
  );
};

export default SoundEffects;
