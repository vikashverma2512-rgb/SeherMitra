import React from 'react';
import { ShoppingBag, Briefcase, Menu, X, ArrowLeft, Truck, Store, ShoppingBasket } from 'lucide-react';
import { useStore } from '../store';
import { motion } from 'framer-motion';
import ProfileNavButton from './ProfileNavButton';

const Navbar: React.FC = () => {
  const { currentView, setView, cart, toggleCart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isLanding = currentView === 'landing';

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 left-0 right-0 z-50 px-4 py-3 bg-indigo border-b-4 border-turmeric shadow-hard transition-all duration-300 relative overflow-hidden"
    >
      {/* Decorative top pattern */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rani via-turmeric to-chilli opacity-50"></div>

      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          {!isLanding && (
            <button 
              onClick={() => setView('landing')}
              className="p-2 rounded-full bg-turmeric text-black hover:bg-rani hover:text-white transition-colors border-2 border-black shadow-hard-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div 
            className="cursor-pointer group"
            onClick={() => setView('landing')}
          >
            <h1 className="text-2xl md:text-3xl font-display text-white tracking-wide group-hover:scale-105 transition-transform" style={{ textShadow: '2px 2px 0px #000' }}>
              SeherMitra
            </h1>
            <span className="text-turmeric text-xs font-bold tracking-widest uppercase block -mt-1">The Digital Bazaar</span>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
           <button 
            onClick={() => setView('kirana')}
            className={`hidden md:flex flex-col items-center group ${currentView === 'kirana' ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
          >
             <div className="bg-mustard p-2 rounded-lg border-2 border-black shadow-hard-sm group-hover:-translate-y-1 transition-transform">
                <ShoppingBasket className="w-5 h-5 text-black" />
             </div>
             <span className="text-[10px] font-bold text-white mt-1">Rashan</span>
          </button>

          <button 
            onClick={() => setView('vendor')}
            className={`hidden md:flex flex-col items-center group ${currentView === 'vendor' ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
          >
             <div className="bg-rani p-2 rounded-lg border-2 border-black shadow-hard-sm group-hover:-translate-y-1 transition-transform">
                <Store className="w-5 h-5 text-white" />
             </div>
             <span className="text-[10px] font-bold text-white mt-1">Dukaandaar</span>
          </button>

          <button 
            onClick={() => setView('hiring')}
            className={`hidden md:flex flex-col items-center group ${currentView === 'hiring' ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
          >
             <div className="bg-turmeric p-2 rounded-lg border-2 border-black shadow-hard-sm group-hover:-translate-y-1 transition-transform">
                <Briefcase className="w-5 h-5 text-black" />
             </div>
             <span className="text-[10px] font-bold text-white mt-1">Rozgaar</span>
          </button>
          
          <div className="flex items-center gap-2 md:gap-4 border-l-2 border-white/20 pl-2 md:pl-4">
            <div className="relative">
              <button 
                onClick={toggleCart}
                className="p-3 bg-white rounded-full border-2 border-black shadow-hard-sm hover:bg-turmeric transition-colors relative"
              >
                <ShoppingBag className="w-5 h-5 text-black" />
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-6 h-6 bg-chilli text-white text-xs font-bold flex items-center justify-center rounded-full border border-black"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            </div>

            <ProfileNavButton />
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;