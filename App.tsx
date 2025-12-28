import React from 'react';
import { useStore } from './store';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import LandingView from './views/LandingView';
import MarketplaceView from './views/MarketplaceView';
import HiringView from './views/HiringView';
import VendorDashboard from './views/VendorDashboard';
import KiranaView from './views/KiranaView';
import ProfileView from './views/ProfileView';
import AuthUI from './components/AuthUI';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const { currentView, isAuthenticated } = useStore();

  if (!isAuthenticated) {
    return (
      <div className="bg-texture min-h-screen font-body flex items-center justify-center">
         <AuthUI />
      </div>
    );
  }

  return (
    <div className="bg-paper min-h-screen font-body text-slate-900 overflow-x-hidden selection:bg-turmeric selection:text-black">
      <Navbar />
      <CartSidebar />
      
      <main>
        <AnimatePresence mode="wait">
          {currentView === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <LandingView />
            </motion.div>
          )}

          {currentView === 'marketplace' && (
             <motion.div
               key="marketplace"
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 1.05 }}
               transition={{ duration: 0.4 }}
             >
               <MarketplaceView />
             </motion.div>
          )}

          {currentView === 'kirana' && (
             <motion.div
               key="kirana"
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 1.05 }}
               transition={{ duration: 0.4 }}
             >
               <KiranaView />
             </motion.div>
          )}

          {currentView === 'hiring' && (
             <motion.div
               key="hiring"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               transition={{ duration: 0.4 }}
             >
               <HiringView />
             </motion.div>
          )}

          {currentView === 'vendor' && (
             <motion.div
               key="vendor"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.4 }}
             >
               <VendorDashboard />
             </motion.div>
          )}

          {currentView === 'profile' && (
             <motion.div
               key="profile"
               initial={{ opacity: 0, rotateY: 90 }}
               animate={{ opacity: 1, rotateY: 0 }}
               exit={{ opacity: 0, rotateY: -90 }}
               transition={{ duration: 0.4 }}
             >
               <ProfileView />
             </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;