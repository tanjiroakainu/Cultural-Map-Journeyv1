import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        overflow: 'hidden'
      }}
    >
      {/* Gradient Background */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite'
        }}
      />

      {/* Animated Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: '4px',
            height: '4px',
            background: 'rgba(255, 255, 255, 0.3)',
            borderRadius: '50%'
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}

      {/* Floating Cultural Symbols */}
      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          fontSize: '30px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        🏯
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '60%',
          right: '15%',
          fontSize: '25px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -15, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1
        }}
      >
        🏮
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '40%',
          right: '5%',
          fontSize: '35px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -8, 0],
          rotate: [0, 3, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2
        }}
      >
        🗾
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '80%',
          left: '20%',
          fontSize: '28px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -12, 0],
          rotate: [0, -3, 0]
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5
        }}
      >
        🏛️
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '30%',
          left: '80%',
          fontSize: '32px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -18, 0],
          rotate: [0, 4, 0]
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5
        }}
      >
        🏔️
      </motion.div>

      {/* Additional cultural symbols for new countries */}
      <motion.div
        style={{
          position: 'absolute',
          top: '15%',
          left: '30%',
          fontSize: '26px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -14, 0],
          rotate: [0, -2, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2.5
        }}
      >
        🐉
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '70%',
          right: '25%',
          fontSize: '24px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -16, 0],
          rotate: [0, 3, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3
        }}
      >
        🐘
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '45%',
          left: '70%',
          fontSize: '30px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -10, 0],
          rotate: [0, -4, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1
        }}
      >
        🏮
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          top: '85%',
          right: '40%',
          fontSize: '22px',
          opacity: 0.1
        }}
        animate={{
          y: [0, -20, 0],
          rotate: [0, 2, 0]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3.5
        }}
      >
        🌸
      </motion.div>

      {/* CSS Animation for gradient */}
      <style>
        {`
          @keyframes gradientShift {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
        `}
      </style>
    </div>
  );
};

export default AnimatedBackground;
