import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Countdown } from './Countdown';
import { ChevronDown } from 'lucide-react';

export const CurtainReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Split the screen: Left moves left, Right moves right
  // We multiply by 100 to move it 100% of its width
  const xLeft = useTransform(smoothProgress, [0, 1], ["0%", "-100%"]);
  const xRight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  
  // Fade out content inside the curtain faster than the curtain moves
  // Adjusted for shorter scroll distance: fade out by 50% progress
  const contentOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);
  const contentScale = useTransform(smoothProgress, [0, 0.5], [1, 0.9]);

  // Reduced height from 200vh to 135vh.
  // This means the "scroll distance" to complete the animation is 35vh.
  // This satisfies "1 scroll là rèm hiện ra xong hết".
  return (
    <div ref={containerRef} className="relative h-[135vh] z-40">
      
      {/* Sticky Container that holds the curtains */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex pointer-events-none">
        
        {/* Left Curtain */}
        <motion.div 
          style={{ x: xLeft }}
          className="w-1/2 h-full bg-brand-black border-r border-zinc-900/50 z-20 relative"
        >
             {/* Content Mirror (Left Half) - purely visual trickery or just simpler centered absolute content */}
        </motion.div>

        {/* Right Curtain */}
        <motion.div 
          style={{ x: xRight }}
          className="w-1/2 h-full bg-brand-black border-l border-zinc-900/50 z-20 relative"
        >
        </motion.div>

        {/* The Content sitting ON TOP of the split curtains but fading out */}
        <motion.div 
            style={{ opacity: contentOpacity, scale: contentScale }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-auto"
        >
             {/* Logo / Header Area */}
             <div className="mb-12 text-center px-4">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-red flex items-center justify-center rounded-sm">
                      <span className="font-display font-bold text-2xl md:text-3xl text-white">D</span>
                  </div>
                  <div className="text-left leading-none">
                    <span className="block font-display font-bold text-2xl md:text-3xl tracking-tight text-brand-red">DACY</span>
                    <span className="block text-[10px] md:text-xs tracking-wider text-gray-400">BUSINESS PARK</span>
                  </div>
                </div>
                
                <h1 className="text-5xl md:text-9xl font-display font-bold uppercase tracking-tighter text-white mb-2">
                  Phase II
                </h1>
                <h2 className="text-4xl md:text-8xl font-display font-bold uppercase tracking-tighter text-brand-red mb-12">
                  Reveal
                </h2>
             </div>

             {/* Countdown */}
             <Countdown />

             {/* Scroll Indicator */}
             <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-12 flex flex-col items-center gap-2"
             >
               <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500">Scroll to Unveil</span>
               <div className="h-12 w-[1px] bg-brand-red/50"></div>
               <ChevronDown className="w-4 h-4 text-brand-red" />
             </motion.div>
        </motion.div>
      </div>
    </div>
  );
};