import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { MapPin, Phone, Mail, Languages, PenTool, Award, Save, X, Check, LogOut } from 'lucide-react';
import { UserRole } from '../types';

const ProfileView: React.FC = () => {
  const { user, language, setLanguage, updateUser, logout } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  
  // Local state for editing fields
  const [editName, setEditName] = useState(user?.name || '');
  const [editRole, setEditRole] = useState<UserRole>(user?.role || 'grahak');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  if (!user) return null;

  const labels = {
    title: { en: 'IDENTITY CARD', hi: 'PEHCHAAN PATRA' },
    name: { en: 'Name', hi: 'Naam' },
    role: { en: 'Role', hi: 'Kaam' },
    location: { en: 'Location', hi: 'Sthan' },
    contact: { en: 'Contact', hi: 'Sampark' },
    id: { en: 'ID No.', hi: 'Kramank' },
    edit: { en: 'Edit Profile', hi: 'Badlaav Karein' },
    save: { en: 'Save Changes', hi: 'Surakshit Karein' },
    cancel: { en: 'Cancel', hi: 'Radd Karein' },
    govt: { en: 'Govt. of SeherMitra', hi: 'SeherMitra Sarkar' },
    digital: { en: 'Digital Bazaar Code', hi: 'Digital Bazaar Code' },
    na: { en: 'N/A', hi: 'Upalabdh Nahi' },
    role_grahak: { en: 'Consumer', hi: 'Grahak' },
    role_dukandaar: { en: 'Merchant', hi: 'Dukandaar' },
    role_karigar: { en: 'Artisan/Worker', hi: 'Karigar' },
    logout: { en: 'Sign Out', hi: 'Bahir Nikle' },
  };

  const getRoleLabel = (role: string) => {
    const key = `role_${role}` as keyof typeof labels;
    return labels[key] ? labels[key][language] : role;
  };

  const handleEditClick = () => {
    setEditName(user.name);
    setEditRole(user.role);
    setEditPhone(user.phone || '');
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editName.trim()) {
      updateUser({
        name: editName,
        role: editRole,
        phone: editPhone
      });
      setIsEditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      {/* 3D Flip Container */}
      <motion.div
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
        className="w-full max-w-3xl perspective-1000"
      >
        <div className="bg-[#fdfbf7] relative border-[8px] border-double border-black shadow-hard-xl rounded-lg overflow-hidden flex flex-col md:flex-row min-h-[500px]">
          
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Watermark" className="w-96 h-96 grayscale" />
          </div>

          {/* Left / Top Section - Photo & QR */}
          <div className="w-full md:w-1/3 bg-gray-100 border-b-4 md:border-b-0 md:border-r-4 border-black p-6 flex flex-col items-center justify-between relative">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>

             <div className="mt-4 text-center w-full">
                <div className="w-40 h-40 mx-auto bg-white border-4 border-black p-1 shadow-md mb-4 rotate-1 overflow-hidden">
                   <img src={user.photo} alt={user.name} className="w-full h-full object-cover grayscale contrast-125" />
                </div>
                <div className="bg-black text-white px-2 py-1 font-mono text-xs inline-block mb-4">
                   {user.id.toUpperCase().slice(0, 12)}
                </div>
             </div>

             {/* QR Code */}
             <div className="bg-white p-2 border-2 border-black w-full max-w-[150px] aspect-square flex flex-col items-center justify-center shadow-hard-sm">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${user.id}`} 
                  alt="QR Code" 
                  className="w-full h-full opacity-90"
                />
             </div>
             <p className="text-[10px] font-bold text-center mt-1 uppercase tracking-widest text-gray-500">{labels.digital[language]}</p>
          </div>

          {/* Right / Bottom Section - Details */}
          <div className="flex-1 p-8 flex flex-col relative bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')]">
             {/* Header */}
             <div className="border-b-4 border-black pb-4 mb-6 flex justify-between items-start">
                <div>
                   <h2 className="text-sm font-bold text-gray-500 tracking-[0.2em] uppercase mb-1">{labels.govt[language]}</h2>
                   <h1 className="text-3xl md:text-4xl font-display text-indigo uppercase leading-none">
                      {labels.title[language]}
                   </h1>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  {/* Language Toggle */}
                  <button 
                    onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                    className="flex items-center gap-1 text-xs font-bold border-2 border-black px-2 py-1 hover:bg-black hover:text-white transition-colors bg-white/50"
                  >
                     <Languages className="w-3 h-3" />
                     {language === 'en' ? 'HI' : 'EN'}
                  </button>

                  {/* Log Out Button */}
                  <button 
                    onClick={logout}
                    className="flex items-center gap-1 text-xs font-bold border-2 border-red-600 text-red-600 px-2 py-1 hover:bg-red-600 hover:text-white transition-colors bg-white/50"
                  >
                     <LogOut className="w-3 h-3" />
                     {labels.logout[language]}
                  </button>
                </div>
             </div>

             {/* Fields */}
             <div className="space-y-6 flex-1 font-body">
                <div className="group">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">{labels.name[language]}</label>
                   <div className="text-2xl md:text-3xl font-display text-black border-b-2 border-black border-dashed pb-1 w-full flex items-center justify-between min-h-[48px]">
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full bg-white/50 border-none outline-none text-indigo focus:ring-0 px-1"
                          autoFocus
                        />
                      ) : (
                        <>
                          {user.name}
                          <Award className="w-6 h-6 text-turmeric fill-current opacity-0 group-hover:opacity-100 transition-opacity" />
                        </>
                      )}
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">{labels.role[language]}</label>
                      <div className="text-xl font-bold text-black border-b-2 border-black border-dashed pb-1 uppercase min-h-[40px] flex items-center">
                         {isEditing ? (
                           <select 
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value as UserRole)}
                            className="w-full bg-white/50 border-none outline-none text-sm p-0 cursor-pointer text-indigo font-bold uppercase"
                           >
                             <option value="grahak">{labels.role_grahak[language]}</option>
                             <option value="dukandaar">{labels.role_dukandaar[language]}</option>
                             <option value="karigar">{labels.role_karigar[language]}</option>
                           </select>
                         ) : (
                           getRoleLabel(user.role)
                         )}
                      </div>
                   </div>
                   <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">{labels.location[language]}</label>
                      <div className="text-xl font-bold text-black border-b-2 border-black border-dashed pb-1 flex items-center gap-2 min-h-[40px]">
                         <MapPin className="w-4 h-4 text-chilli shrink-0" />
                         <span className="truncate">{user.location?.address || labels.na[language]}</span>
                      </div>
                   </div>
                </div>

                <div>
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">{labels.contact[language]}</label>
                   <div className="text-lg font-bold text-black border-b-2 border-black border-dashed pb-1 flex flex-col gap-1 min-h-[60px] justify-center">
                      {user.email && (
                         <span className="flex items-center gap-2 text-base"><Mail className="w-4 h-4 text-gray-600" /> {user.email}</span>
                      )}
                      <span className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-600" /> 
                        {isEditing ? (
                          <div className="flex items-center gap-1">
                            <span>+91</span>
                            <input 
                              type="tel" 
                              value={editPhone}
                              onChange={(e) => setEditPhone(e.target.value)}
                              className="bg-white/50 w-32 border-none outline-none text-indigo focus:ring-0 px-1"
                              placeholder="Phone Number"
                            />
                          </div>
                        ) : (
                           `+91 ${user.phone}`
                        )}
                      </span>
                   </div>
                </div>
             </div>

             {/* Footer / Edit Stamp */}
             <div className="mt-8 flex justify-end items-end relative min-h-[60px]">
                <div className="absolute left-0 bottom-0 w-24 opacity-60">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Spinning_Ashoka_Chakra.gif/220px-Spinning_Ashoka_Chakra.gif" className="grayscale opacity-20" alt="" />
                </div>
                
                {isEditing ? (
                  <div className="flex gap-2">
                     <button 
                       onClick={() => setIsEditing(false)}
                       className="group border-2 border-red-600 text-red-600 px-4 py-2 rounded-full font-display uppercase text-sm tracking-wider flex items-center gap-1 hover:bg-red-50 transition-colors"
                     >
                        <X className="w-4 h-4" />
                        {labels.cancel[language]}
                     </button>
                     <button 
                       onClick={handleSave}
                       className="group border-2 border-green-600 bg-green-600 text-white px-4 py-2 rounded-full font-display uppercase text-sm tracking-wider flex items-center gap-1 hover:bg-green-700 transition-colors shadow-md"
                     >
                        <Check className="w-4 h-4" />
                        {labels.save[language]}
                     </button>
                  </div>
                ) : (
                  <button 
                    onClick={handleEditClick}
                    className="group relative transform rotate-[-5deg] hover:rotate-0 transition-transform duration-300"
                  >
                     <div className="absolute inset-0 border-4 border-indigo rounded-full animate-ping opacity-20"></div>
                     <div className="border-4 border-indigo text-indigo px-6 py-2 rounded-full font-display uppercase text-lg tracking-widest flex items-center gap-2 bg-indigo/5 backdrop-blur-sm">
                        <PenTool className="w-5 h-5" />
                        {labels.edit[language]}
                     </div>
                  </button>
                )}
             </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileView;