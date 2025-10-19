import React, { useRef, useEffect, useState, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  type: 'folklore' | 'myth' | 'historical' | 'cultural';
}

const InteractiveParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const animationRef = useRef<number>();

  const particleTypes = [
    { type: 'folklore' as const, symbol: '📚', color: '#e74c3c' },
    { type: 'myth' as const, symbol: '🌟', color: '#9b59b6' },
    { type: 'historical' as const, symbol: '🏛️', color: '#f39c12' },
    { type: 'cultural' as const, symbol: '🎭', color: '#27ae60' }
  ];

  const createParticle = useCallback((x: number, y: number, type: 'folklore' | 'myth' | 'historical' | 'cultural') => {
    const particleType = particleTypes.find(p => p.type === type) || particleTypes[0];
    return {
      id: Math.random(),
      x,
      y,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4,
      size: Math.random() * 20 + 10,
      color: particleType.color,
      life: 0,
      maxLife: 300,
      type
    };
  }, [particleTypes]);

  const handleClick = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const randomType = particleTypes[Math.floor(Math.random() * particleTypes.length)].type;
    const newParticle = createParticle(x, y, randomType);
    
    setParticles(prev => [...prev, newParticle]);
  }, [createParticle, particleTypes]);

  const updateParticles = useCallback(() => {
    setParticles(prev => 
      prev
        .map(particle => ({
          ...particle,
          x: particle.x + particle.vx,
          y: particle.y + particle.vy,
          life: particle.life + 1,
          vx: particle.vx * 0.99,
          vy: particle.vy * 0.99
        }))
        .filter(particle => particle.life < particle.maxLife)
    );
  }, []);

  const drawParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      const alpha = 1 - (particle.life / particle.maxLife);
      const particleType = particleTypes.find(p => p.type === particle.type);
      
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.font = `${particle.size}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(particleType?.symbol || '✨', particle.x, particle.y);
      
      // Add glow effect
      ctx.shadowColor = particle.color;
      ctx.shadowBlur = 20;
      ctx.fillText(particleType?.symbol || '✨', particle.x, particle.y);
      ctx.restore();
    });
  }, [particles, particleTypes]);

  const animate = useCallback(() => {
    updateParticles();
    drawParticles();
    animationRef.current = requestAnimationFrame(animate);
  }, [updateParticles, drawParticles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('click', handleClick);

    // Start animation
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('click', handleClick);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate, handleClick]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'auto',
        zIndex: 1
      }}
    />
  );
};

export default InteractiveParticles;