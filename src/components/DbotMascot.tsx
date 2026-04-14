import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface DbotMascotProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export default function DbotMascot({ 
  size = 60, 
  className = "", 
  animate = true 
}: DbotMascotProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<SVGSVGElement>(null);
  
  // Controls for the blink animation
  const eyeLControls = useAnimation();
  const eyeRControls = useAnimation();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Blink sequence
  useEffect(() => {
    if (!animate) return;
    
    const blink = async () => {
      await Promise.all([
        eyeLControls.start({ scaleY: 0.1, transition: { duration: 0.1 } }),
        eyeRControls.start({ scaleY: 0.1, transition: { duration: 0.1, delay: 0.02 } })
      ]);
      await Promise.all([
        eyeLControls.start({ scaleY: 1, transition: { duration: 0.1 } }),
        eyeRControls.start({ scaleY: 1, transition: { duration: 0.1 } })
      ]);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.3) blink(); // Semi-random blinking
    }, 4000);

    return () => clearInterval(interval);
  }, [animate, eyeLControls, eyeRControls]);

  // Eye tracking logic
  const getEyeParallax = (baseX: number, baseY: number) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const dx = mousePos.x - centerX;
    const dy = mousePos.y - centerY;
    
    const distance = Math.sqrt(dx * dx + dy * dy);
    // Limit movement
    const maxMove = 2.8;
    const move = Math.min(maxMove, distance / 50);
    const angle = Math.atan2(dy, dx);
    
    return {
      x: Math.cos(angle) * move,
      y: Math.sin(angle) * move
    };
  };

  const parallax = getEyeParallax(0, 0);

  return (
    <motion.svg
      ref={containerRef}
      width={size}
      height={size * (72/60)}
      viewBox="0 0 60 72"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} overflow-visible`}
      animate={animate ? {
        y: [0, -4, 0],
      } : {}}
      transition={animate ? {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      } : {}}
      style={{ filter: "drop-shadow(0 2px 8px hsla(var(--primary) / 0.15))" }}
    >
      {/* Body */}
      <path 
        d="M 8 10 L 8 58 L 22 58 C 52 58 52 10 22 10 Z"
        fill="hsl(var(--primary) / 0.08)"
        stroke="hsl(var(--primary))"
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      
      {/* Face/Screen */}
      <path 
        d="M 12 16 L 22 16 C 45 16 45 52 22 52 L 12 52 Z"
        fill="hsl(var(--background))"
        opacity="0.92"
      />

      {/* Left Eye Group */}
      <motion.g 
        animate={eyeLControls} 
        style={{ transformOrigin: "23px 31px" }}
      >
        <circle cx="23" cy="31" r="7.5" fill="white"/>
        {/* Iris (moves at 0.5 parallax) */}
        <circle 
          cx={23 + parallax.x * 0.5} 
          cy={31 + parallax.y * 0.5} 
          r="5.2" 
          fill="hsl(var(--primary))"
        />
        {/* Pupil (moves at 1.0 parallax) */}
        <circle 
          cx={23 + parallax.x} 
          cy={31 + parallax.y} 
          r="3.2" 
          fill="hsl(var(--background))"
        />
        {/* Highlight (moves at 0.3 parallax) */}
        <circle 
          cx={21 + parallax.x * 0.3} 
          cy={29 + parallax.y * 0.3} 
          r="2" 
          fill="white" 
          opacity="0.8"
        />
      </motion.g>

      {/* Right Eye Group */}
      <motion.g 
        animate={eyeRControls} 
        style={{ transformOrigin: "36px 31px" }}
      >
        <circle cx="36" cy="31" r="7.5" fill="white"/>
        {/* Iris */}
        <circle 
          cx={36 + parallax.x * 0.5} 
          cy={31 + parallax.y * 0.5} 
          r="5.2" 
          fill="hsl(var(--primary))"
        />
        {/* Pupil */}
        <circle 
          cx={36 + parallax.x} 
          cy={31 + parallax.y} 
          r="3.2" 
          fill="hsl(var(--background))"
        />
        {/* Highlight */}
        <circle 
          cx={34 + parallax.x * 0.3} 
          cy={29 + parallax.y * 0.3} 
          r="2" 
          fill="white" 
          opacity="0.8"
        />
      </motion.g>

      {/* Smile */}
      <path 
        d="M 23 44 Q 29 50 35 44" 
        fill="none" 
        stroke="hsl(var(--primary))"
        strokeWidth="2.2" 
        strokeLinecap="round" 
        opacity="0.85"
      />

      {/* Feet */}
      <rect x="13" y="58" width="10" height="5.5" rx="2.8" fill="hsl(var(--primary))"/>
      <rect x="28" y="58" width="10" height="5.5" rx="2.8" fill="hsl(var(--primary))"/>
    </motion.svg>
  );
}
