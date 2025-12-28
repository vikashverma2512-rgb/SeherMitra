import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { ArrowRight, Utensils, Hammer, ShoppingBasket } from 'lucide-react';

const LandingView: React.FC = () => {
  const setView = useStore((state) => state.setView);

  return (
    <div className="min-h-[calc(100vh-80px)] w-full flex flex-col md:flex-row overflow-hidden bg-black">
      
      {/* 1. Consumer / Food (Turmeric) */}
      <motion.div 
        className="relative flex-1 group cursor-pointer overflow-hidden bg-turmeric border-b-8 md:border-b-0 md:border-r-8 border-black flex items-center justify-center min-h-[33vh] md:min-h-full"
        onClick={() => setView('marketplace')}
        whileHover={{ flex: 1.5 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-multiply group-hover:opacity-40 transition-opacity" />
        
        <div className="z-10 text-center p-4 md:p-8 transform group-hover:scale-105 transition-transform duration-300">
           <motion.div
             animate={{ rotate: [0, -5, 5, 0] }}
             transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
             className="inline-block bg-white p-4 rounded-full border-4 border-black shadow-hard mb-4"
           >
              <Utensils className="w-8 h-8 md:w-12 md:h-12 text-chilli" />
           </motion.div>
           <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-black mb-2" style={{ textShadow: '2px 2px 0px #fff' }}>
             Bhookh <br/> Lagi Hai?
           </h2>
           <p className="text-lg font-bold text-black/80 mb-4 font-display">(Street Food)</p>
           
           <span className="hidden md:inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-none font-bold text-sm uppercase tracking-wider shadow-hard hover:bg-chilli transition-colors border-2 border-white">
             Chalo Khayein <ArrowRight className="w-4 h-4" />
           </span>
        </div>
      </motion.div>

      {/* 2. Kirana / Grocery (Mustard & Green) */}
      <motion.div 
        className="relative flex-1 group cursor-pointer overflow-hidden bg-mustard border-b-8 md:border-b-0 md:border-r-8 border-black flex items-center justify-center min-h-[33vh] md:min-h-full"
        onClick={() => setView('kirana')}
        whileHover={{ flex: 1.5 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-25 mix-blend-multiply group-hover:opacity-40 transition-opacity" />
        <div className="absolute inset-0 bg-dukanGreen/10 group-hover:bg-transparent transition-colors" />

        <div className="z-10 text-center p-4 md:p-8 transform group-hover:scale-105 transition-transform duration-300">
           <motion.div
             animate={{ y: [0, -5, 0] }}
             transition={{ repeat: Infinity, duration: 3 }}
             className="inline-block bg-basmati p-4 rounded-full border-4 border-black shadow-hard mb-4"
           >
              <ShoppingBasket className="w-8 h-8 md:w-12 md:h-12 text-dukanGreen" />
           </motion.div>
           <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-white mb-2" style={{ textShadow: '3px 3px 0px #000' }}>
             Kirana <br/> Dukan
           </h2>
           <p className="text-lg font-bold text-white/90 mb-4 font-display">(Daily Ration)</p>

           <span className="hidden md:inline-flex items-center gap-2 bg-dukanGreen text-white px-4 py-2 rounded-none font-bold text-sm uppercase tracking-wider shadow-hard hover:bg-black transition-colors border-2 border-white">
             Bora Bharo <ArrowRight className="w-4 h-4" />
           </span>
        </div>
      </motion.div>

      {/* 3. Labor / Hiring (Rani Pink) */}
      <motion.div 
        className="relative flex-1 group cursor-pointer overflow-hidden bg-rani flex items-center justify-center min-h-[33vh] md:min-h-full"
        onClick={() => setView('hiring')}
        whileHover={{ flex: 1.5 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-multiply group-hover:opacity-40 transition-opacity" />
        
        <div className="z-10 text-center p-4 md:p-8 transform group-hover:scale-105 transition-transform duration-300">
           <motion.div
             animate={{ y: [0, -10, 0] }}
             transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 0.5 }}
             className="inline-block bg-white p-4 rounded-full border-4 border-black shadow-hard mb-4"
           >
              <Hammer className="w-8 h-8 md:w-12 md:h-12 text-indigo" />
           </motion.div>
           <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-white mb-2" style={{ textShadow: '3px 3px 0px #000' }}>
             Kaam <br/> Chahiye?
           </h2>
           <p className="text-lg font-bold text-white/90 mb-4 font-display">(Need Work?)</p>

           <span className="hidden md:inline-flex items-center gap-2 bg-indigo text-white px-4 py-2 rounded-none font-bold text-sm uppercase tracking-wider shadow-hard hover:bg-black transition-colors border-2 border-white">
             Stall-Force <ArrowRight className="w-4 h-4" />
           </span>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingView;