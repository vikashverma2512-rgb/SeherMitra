import React from 'react';
import { useStore } from '../store';
import { User } from 'lucide-react';

export default function ProfileNavButton() {
  const { user, setView, currentView } = useStore();

  if (!user) return null;

  return (
    <div className="relative group ml-2 md:ml-4">
      <button
        onClick={() => setView('profile')}
        className={`w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border-2 transition-all duration-300 shadow-hard-sm hover:shadow-hard hover:-translate-y-1
          ${currentView === 'profile' ? 'border-turmeric ring-2 ring-black' : 'border-mustard hover:border-black'}
        `}
      >
        {user.photo ? (
          <img 
            src={user.photo} 
            alt={user.name} 
            className="w-full h-full object-cover bg-white"
          />
        ) : (
          <div className="w-full h-full bg-basmati flex items-center justify-center">
            <User className="w-6 h-6 text-black" />
          </div>
        )}
      </button>

      {/* Tooltip */}
      <div className="absolute top-full right-0 mt-2 w-max opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
        <div className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-none border-2 border-white shadow-lg uppercase tracking-wider relative">
          <div className="absolute -top-1 right-3 w-2 h-2 bg-black border-l-2 border-t-2 border-white transform rotate-45"></div>
          Aapki Pehchaan
        </div>
      </div>
    </div>
  );
}