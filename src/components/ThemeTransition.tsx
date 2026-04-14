import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/ThemeContext';

/*
  Clean fullscreen overlay transition for theme switching.
  Uses gradient morph + particle burst instead of a rocket.
*/

export default function ThemeTransition() {
  const { isTransitioning, theme } = useTheme();

  const isGoingToEarth = theme === 'dark';

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background gradient morph */}
          <motion.div
            className="absolute inset-0"
            initial={{
              background: isGoingToEarth
                ? 'linear-gradient(180deg, #0a0f0d 0%, #0d1b2a 50%, #1b2838 100%)'
                : 'linear-gradient(180deg, #fef3e2 0%, #fce4c4 50%, #f8d4a0 100%)',
            }}
            animate={{
              background: isGoingToEarth
                ? [
                    'linear-gradient(180deg, #0a0f0d 0%, #0d1b2a 50%, #1b2838 100%)',
                    'linear-gradient(180deg, #1b2838 0%, #2d4a5e 50%, #87CEEB 100%)',
                    'linear-gradient(180deg, #87CEEB 0%, #fce4c4 50%, #fef3e2 100%)',
                  ]
                : [
                    'linear-gradient(180deg, #fef3e2 0%, #fce4c4 50%, #f8d4a0 100%)',
                    'linear-gradient(180deg, #87CEEB 0%, #2d4a5e 50%, #1b2838 100%)',
                    'linear-gradient(180deg, #1b2838 0%, #0d1b2a 50%, #0a0f0d 100%)',
                  ],
            }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />

          {/* Radial pulse from center */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: isGoingToEarth
                ? 'radial-gradient(circle, rgba(255,200,100,0.4) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(100,150,255,0.4) 0%, transparent 70%)',
            }}
            initial={{ width: 0, height: 0, opacity: 0 }}
            animate={{
              width: ['0px', '200vw'],
              height: ['0px', '200vh'],
              opacity: [0, 0.8, 0],
            }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />

          {/* Scattered particles */}
          {[...Array(20)].map((_, i) => {
            const angle = (i / 20) * Math.PI * 2;
            const distance = 40 + Math.random() * 30;
            return (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                style={{
                  background: isGoingToEarth
                    ? `hsl(${30 + Math.random() * 30}, 80%, ${60 + Math.random() * 20}%)`
                    : `hsl(${220 + Math.random() * 60}, 70%, ${50 + Math.random() * 30}%)`,
                }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x: Math.cos(angle) * distance + 'vw',
                  y: Math.sin(angle) * distance + 'vh',
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 1.2,
                  delay: 0.4 + Math.random() * 0.4,
                  ease: 'easeOut',
                }}
              />
            );
          })}

          {/* Center icon glow */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: isGoingToEarth
                ? 'radial-gradient(circle, rgba(255,180,50,0.6) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(100,100,255,0.6) 0%, transparent 70%)',
              boxShadow: isGoingToEarth
                ? '0 0 60px 20px rgba(255,180,50,0.3)'
                : '0 0 60px 20px rgba(100,100,255,0.3)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.5, 2, 0],
              opacity: [0, 1, 0.8, 0],
            }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
