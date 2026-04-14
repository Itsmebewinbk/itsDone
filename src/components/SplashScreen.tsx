import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DbotMascot from './DbotMascot';
import siteData from '@/data/site.json';

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState(siteData.splashConfig.statuses[0]);

  const { timings, statuses } = siteData.splashConfig;

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), timings.dbot_appear),
      setTimeout(() => setStep(2), timings.prefix_appear),
      setTimeout(() => setStep(3), timings.suffix_appear),
      setTimeout(() => {
        setStep(4);
        setStatus(statuses[1]);
      }, timings.build_start),
      setTimeout(() => setStatus(statuses[2]), timings.almost_done),
      setTimeout(() => setStatus(statuses[3]), timings.finished),
      setTimeout(() => setStep(5), timings.fade_out),
    ];

    const finalTimer = setTimeout(onFinish, timings.completion);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finalTimer);
    };
  }, [onFinish, timings, statuses]);

  return (
    <AnimatePresence>
      {step < 5 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {/* Particles Background simulation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
             {[...Array(20)].map((_, i) => (
               <motion.div
                 key={i}
                 className="absolute w-1 h-1 rounded-full bg-primary/40"
                 initial={{ 
                   x: Math.random() * 100 + "%", 
                   y: Math.random() * 100 + "%",
                   opacity: Math.random()
                 }}
                 animate={{ 
                   y: [null, Math.random() * 100 + "%"],
                   opacity: [0.2, 0.5, 0.2]
                 }}
                 transition={{ 
                   duration: Math.random() * 10 + 5, 
                   repeat: Infinity, 
                   ease: "linear" 
                 }}
               />
             ))}
          </div>

          <div className="flex items-center gap-0 select-none">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={step >= 2 ? { opacity: 1, x: 0 } : {}}
              className="font-heading text-5xl md:text-6xl font-medium text-muted-foreground mr-1"
            >
              {siteData.brandParts.prefix}
            </motion.span>

            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
              animate={step >= 1 ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="-mr-4 z-10"
            >
              <DbotMascot size={80} animate={true} />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: 20 }}
              animate={step >= 3 ? { opacity: 1, x: 0 } : {}}
              className="font-heading text-5xl md:text-6xl font-bold text-foreground"
            >
              {siteData.brandParts.suffix}
            </motion.span>
          </div>

          {/* Progress Section */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="w-64 h-1 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={step >= 4 ? { width: "100%" } : {}}
                transition={{ duration: 3, ease: "easeInOut" }}
              />
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              className="text-xs tracking-[0.2em] uppercase text-muted-foreground"
            >
              {status}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
