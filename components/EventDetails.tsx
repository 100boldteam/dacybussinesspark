import React from 'react';
import { Button } from './ui/Button';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  onRegister: () => void;
}

export const EventDetails: React.FC<Props> = ({ onRegister }) => {
  return (
    // Removed -mt-[100vh]. Content now naturally flows after the curtain animation space.
    // Added a slight negative margin -mt-20 to blend the gradient over the bottom of the previous section nicely.
    <section className="relative z-10 w-full bg-gradient-to-b from-transparent via-brand-black/80 to-brand-black pt-32 pb-32 px-4 md:px-8 -mt-32">
      
      {/* Quote Section */}
      <div className="max-w-4xl mx-auto text-center py-20 md:py-32 opacity-90">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true, margin: "-100px" }}
        >
            <p className="font-display text-2xl md:text-4xl leading-relaxed text-gray-200">
            "Design is not just what it looks like and feels like. <br/>
            <span className="text-white">Design is how it works."</span>
            </p>
            <p className="mt-8 text-gray-500 tracking-widest uppercase text-sm">- Steve Jobs</p>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Event Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <p className="text-brand-red uppercase tracking-widest text-sm font-bold mb-4">You're Invited</p>
              <h2 className="text-5xl md:text-7xl font-display font-bold uppercase leading-[0.9] mb-4">
                Dacy Business Park<br/>
                <span className="text-gray-500">Phase II</span><br/>
                Launch Party
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-800 pt-8">
              <div>
                <div className="flex items-center gap-2 mb-2 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-widest">Date</span>
                </div>
                <p className="text-2xl font-bold font-display">March 11, 2026</p>
                <p className="text-gray-400">Wednesday</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-widest">Time</span>
                </div>
                <p className="text-2xl font-bold font-display">3:30 PM – 5:30 PM</p>
                <p className="text-gray-400">Sunset Reception</p>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8">
                <div className="flex items-center gap-2 mb-2 text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-widest">Location</span>
                </div>
                <p className="text-2xl font-bold font-display mb-2">3300 Dacy Ln, Kyle, TX 78640</p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-red text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">
                    Open Map &rarr;
                </a>
            </div>
          </motion.div>

          {/* Right Column: CTA & Partners */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col h-full justify-center space-y-12 bg-zinc-900/60 p-8 md:p-12 border border-white/5 backdrop-blur-md rounded-sm"
          >
             <div className="text-center space-y-6">
                <h3 className="text-xl uppercase tracking-[0.2em] text-gray-300 font-bold">Join 100 Local Business Leaders</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
                    Experience the future of commercial space in Kyle.<br/>
                    Enjoy networking, exclusive previews, and refreshments.
                </p>
                <div className="pt-4">
                    <Button onClick={onRegister} className="w-full md:w-auto shadow-[0_0_30px_rgba(232,57,35,0.3)]">
                        Request Your Invitation
                    </Button>
                </div>
             </div>

             <div className="pt-12 border-t border-white/10">
                <p className="text-center text-xs uppercase tracking-widest text-gray-600 mb-8">Hosted By</p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Placeholder Logos reflecting the style in screenshot */}
                    <div className="h-8 md:h-10 flex items-center">
                       <span className="font-display font-bold text-xl border-2 border-white p-1">LT</span>
                       <span className="ml-2 text-[10px] leading-tight block">COMMERCIAL<br/>GROUP</span>
                    </div>
                    
                    <div className="h-8 md:h-12 flex items-center">
                        <span className="font-script text-2xl md:text-3xl font-bold">Subele</span>
                        <span className="ml-1 text-[8px] uppercase tracking-widest mt-2">Tequila</span>
                    </div>

                    <div className="h-8 md:h-10 flex items-center border border-white px-2">
                        <span className="font-sans font-bold italic">TacoMan512</span>
                    </div>

                    <div className="h-8 md:h-10 flex items-center">
                        <span className="font-serif italic text-lg">Sage Capital Bank</span>
                    </div>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-32 border-t border-white/5 pt-12 text-center">
          <p className="text-gray-600 text-sm mb-2">© 2025 Dacy Business Park. All rights reserved.</p>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-700 uppercase tracking-wider">
             Powered by <a href="https://www.minai.biz/" target="_blank" rel="noopener noreferrer" className="text-brand-red hover:text-white transition-colors">MINAI</a>
          </div>
      </footer>

    </section>
  );
};