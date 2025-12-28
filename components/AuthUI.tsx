import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, UserRole } from '../types';
import { useStore } from '../store';
import { useGeoLocation } from '../hooks/useGeoLocation';
import { Compass, MapPin, Citrus, Phone, User as UserIcon, Store, Hammer, Check, Info, Camera, X, Image as ImageIcon, Upload, Mail } from 'lucide-react';

const DESI_AVATARS = [
  { seed: 'Raju', label: 'Raju' },
  { seed: 'Priya', label: 'Priya' },
  { seed: 'Kabir', label: 'Kabir' },
  { seed: 'Anjali', label: 'Anjali' },
  { seed: 'Chacha', label: 'Chacha' },
  { seed: 'Dadi', label: 'Dadi' },
  { seed: 'Don', label: 'Bhai' },
  { seed: 'Sona', label: 'Sona' },
];

export default function AuthUI() {
  const login = useStore((state) => state.login);
  const updateLocation = useStore((state) => state.updateLocation);
  
  const [step, setStep] = useState<'login' | 'google_input' | 'onboarding' | 'location' | 'denied'>('login');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('grahak');
  const [tempUser, setTempUser] = useState<Partial<User>>({});
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  
  // Avatar selection state
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const [avatarSeed, setAvatarSeed] = useState('');
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { location, error: geoError, loading: geoLoading, getLocation } = useGeoLocation();

  // Watch for location updates to complete the flow
  useEffect(() => {
    if (location && step === 'location') {
      const fetchAddress = async () => {
        let addressString = "Detected Location";
        try {
          // Use OpenStreetMap Nominatim for free reverse geocoding
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.latitude}&lon=${location.longitude}`);
          if (response.ok) {
            const data = await response.json();
            // Construct a shorter address: Suburb, City
            const addr = data.address;
            const suburb = addr.suburb || addr.neighbourhood || addr.residential || addr.road || '';
            const city = addr.city || addr.town || addr.village || addr.state_district || '';
            addressString = suburb && city ? `${suburb}, ${city}` : data.display_name.split(',').slice(0, 2).join(',');
          }
        } catch (error) {
          console.error("Failed to fetch address:", error);
          addressString = `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
        }

        if (tempUser.name && tempUser.role) {
          const enrichedLocation = {
            ...location,
            address: addressString
          };

          const finalUser: User = {
            id: 'user-' + Date.now(),
            name: tempUser.name,
            email: tempUser.email,
            role: tempUser.role,
            phone: phoneNumber || 'Verified',
            photo: customPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed || tempUser.name}`,
            location: enrichedLocation
          };
          updateLocation(enrichedLocation);
          // Small delay to show success state before closing auth
          setTimeout(() => login(finalUser), 1000);
        }
      };

      fetchAddress();
    }
  }, [location, step, tempUser, login, updateLocation, phoneNumber, avatarSeed, customPhoto]);

  // Watch for geo errors
  useEffect(() => {
    if (geoError && step === 'location') {
      setStep('denied');
    }
  }, [geoError, step]);

  const handleLoginSubmit = () => {
    if (phoneNumber.length > 3) {
      setStep('onboarding');
    }
  };

  const handleGoogleLoginStart = () => {
    setIsGoogleLoading(true);
    // Simulate network delay then open input
    setTimeout(() => {
      setIsGoogleLoading(false);
      setStep('google_input');
    }, 800);
  };

  const handleGoogleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setPhoneNumber("Verified via Google");
      setStep('onboarding');
    }
  };

  const handleProfileSubmit = () => {
    if (name) {
      setTempUser({ name, role, email });
      setStep('location');
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomPhoto(reader.result as string);
        setShowAvatarSelector(false); // Close modal after upload
      };
      reader.readAsDataURL(file);
    }
  };

  const currentAvatarUrl = customPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed || name || 'user'}`;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 overflow-y-auto">
      {/* Truck Art Background Frame */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-lg bg-mustard border-[12px] border-double border-neonPink shadow-hard-xl relative overflow-hidden"
      >
        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-[8px] border-l-[8px] border-parrotGreen z-10"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-[8px] border-r-[8px] border-parrotGreen z-10"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-[8px] border-l-[8px] border-parrotGreen z-10"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-[8px] border-r-[8px] border-parrotGreen z-10"></div>

        <div className="p-8 md:p-12 relative z-0">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: LOGIN */}
            {step === 'login' && (
              <motion.div
                key="login"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                className="text-center"
              >
                <div className="inline-block bg-black text-white px-6 py-2 mb-6 transform -rotate-2 border-2 border-white shadow-hard-sm">
                  <h1 className="font-display text-3xl uppercase tracking-widest text-neonPink" style={{ textShadow: '2px 2px 0px #fff' }}>
                    Horn OK Please
                  </h1>
                </div>
                
                <h2 className="text-4xl font-display text-indigo mb-8" style={{ textShadow: '2px 2px 0px #fff' }}>
                  Andar Aao
                </h2>

                <div className="space-y-6">
                  <div className="bg-white p-2 border-4 border-black shadow-hard transform rotate-1">
                    <button 
                      onClick={handleGoogleLoginStart}
                      disabled={isGoogleLoading}
                      className="w-full bg-blue-600 text-white font-bold py-3 flex items-center justify-center gap-3 hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isGoogleLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
                      )}
                      {isGoogleLoading ? 'Connecting...' : 'Google Se Aao'}
                    </button>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t-2 border-black border-dashed"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-mustard text-black font-bold uppercase">Ya Phir (Or)</span>
                    </div>
                  </div>

                  <div className="bg-white p-6 border-4 border-black shadow-hard transform -rotate-1 relative">
                    <label className="block text-left font-bold uppercase text-xs mb-1 tracking-wider">Mobile Number</label>
                    <div className="flex gap-2">
                       <span className="p-3 bg-gray-200 font-bold border-2 border-black">+91</span>
                       <input 
                         type="tel" 
                         value={phoneNumber}
                         onChange={(e) => setPhoneNumber(e.target.value)}
                         placeholder="98765 43210"
                         className="flex-1 p-3 border-2 border-black font-display text-xl outline-none focus:bg-yellow-50"
                       />
                    </div>
                  </div>

                  <button 
                    onClick={handleLoginSubmit}
                    disabled={phoneNumber.length < 10}
                    className="w-full bg-parrotGreen text-black font-display text-2xl uppercase py-4 border-4 border-black shadow-hard hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 disabled:shadow-none"
                  >
                    OTP Bhejo
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 1.5: GOOGLE INPUT (SIMULATED OAUTH) */}
            {step === 'google_input' && (
              <motion.div
                key="google_input"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white p-6 border-4 border-blue-500 shadow-xl"
              >
                <div className="flex flex-col items-center mb-6">
                   <svg className="w-10 h-10 mb-2" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                   <h3 className="text-xl font-bold text-gray-800">Sign in with Google</h3>
                   <p className="text-sm text-gray-500">to continue to SeherMitra</p>
                </div>

                <form onSubmit={handleGoogleInputSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Email</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@gmail.com"
                      className="w-full p-2 border border-gray-300 rounded bg-gray-50 text-black focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Vikram Singh"
                      className="w-full p-2 border border-gray-300 rounded bg-gray-50 text-black focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                    />
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-2">
                     <button type="button" onClick={() => setStep('login')} className="px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded">Cancel</button>
                     <button type="submit" className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded hover:bg-blue-700">Next</button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 2: PEHCHAAN (ONBOARDING) */}
            {step === 'onboarding' && (
              <motion.div
                key="onboarding"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="text-center"
              >
                <h2 className="text-3xl font-display text-black mb-1">Pehchaan Patra</h2>
                <p className="text-sm font-bold text-gray-700 uppercase tracking-widest mb-6">Create your Identity</p>

                {/* ID Card Container */}
                <div className="bg-paper p-6 border-4 border-black shadow-hard mb-6 relative">
                   {/* "Lamination" Effect */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent pointer-events-none z-20"></div>
                   
                   {/* Stamp */}
                   <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-900/10 rounded-full border-4 border-blue-900/40 flex items-center justify-center transform rotate-12 z-10">
                      <span className="text-[10px] font-bold text-blue-900/60 uppercase text-center leading-none">Govt.<br/>Approved</span>
                   </div>

                   <div className="flex flex-col items-center gap-4 mb-6">
                      <div 
                         onClick={() => setShowAvatarSelector(true)}
                         className="w-24 h-24 bg-gray-200 rounded-full border-4 border-black overflow-hidden relative group cursor-pointer shadow-hard-sm"
                      >
                         <img src={currentAvatarUrl} alt="avatar" className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-6 h-6 text-white" />
                            <span className="text-white text-[10px] font-bold absolute bottom-4">Change</span>
                         </div>
                      </div>
                      <div className="w-full space-y-3">
                         <input 
                           type="text" 
                           value={name}
                           onChange={(e) => setName(e.target.value)}
                           placeholder="Pura Naam (Full Name)"
                           className="w-full text-center bg-transparent border-b-2 border-black border-dashed outline-none font-display text-xl placeholder-gray-400"
                         />
                         {email && (
                            <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-bold bg-green-100 py-1 rounded-full border border-green-300">
                               <Check className="w-4 h-4 text-green-600" />
                               {email}
                            </div>
                         )}
                      </div>
                   </div>

                   <div className="grid grid-cols-3 gap-2">
                      <button 
                        onClick={() => setRole('grahak')}
                        className={`p-2 border-2 ${role === 'grahak' ? 'border-black bg-turmeric' : 'border-gray-300 bg-white'} flex flex-col items-center transition-colors`}
                      >
                         <UserIcon className="w-6 h-6 mb-1" />
                         <span className="text-[10px] font-bold uppercase">Grahak</span>
                      </button>
                      <button 
                        onClick={() => setRole('dukandaar')}
                        className={`p-2 border-2 ${role === 'dukandaar' ? 'border-black bg-rani text-white' : 'border-gray-300 bg-white'} flex flex-col items-center transition-colors`}
                      >
                         <Store className="w-6 h-6 mb-1" />
                         <span className="text-[10px] font-bold uppercase">Dukandaar</span>
                      </button>
                      <button 
                        onClick={() => setRole('karigar')}
                        className={`p-2 border-2 ${role === 'karigar' ? 'border-black bg-indigo text-white' : 'border-gray-300 bg-white'} flex flex-col items-center transition-colors`}
                      >
                         <Hammer className="w-6 h-6 mb-1" />
                         <span className="text-[10px] font-bold uppercase">Karigar</span>
                      </button>
                   </div>
                </div>

                <button 
                    onClick={handleProfileSubmit}
                    disabled={!name}
                    className="w-full bg-black text-white font-display text-xl uppercase py-3 border-2 border-white shadow-lg hover:bg-gray-800 transition-all disabled:opacity-50"
                  >
                    Aage Badho (Next)
                  </button>

                  {/* Avatar Selector Modal */}
                  <AnimatePresence>
                    {showAvatarSelector && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute inset-0 bg-white z-50 flex flex-col p-4"
                      >
                        <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
                          <h3 className="font-display text-xl text-black">Chehra Chunie</h3>
                          <button onClick={() => setShowAvatarSelector(false)}>
                            <X className="w-6 h-6" />
                          </button>
                        </div>

                        {/* Upload from Gallery Button */}
                        <div className="mb-4">
                           <input 
                              type="file" 
                              ref={fileInputRef}
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                           />
                           <button 
                              onClick={() => fileInputRef.current?.click()}
                              className="w-full py-3 bg-indigo text-white font-bold uppercase flex items-center justify-center gap-2 border-2 border-black shadow-hard-sm hover:shadow-hard hover:-translate-y-1 transition-all"
                           >
                              <ImageIcon className="w-5 h-5" />
                              Gallery se Photo Lein
                           </button>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-3 overflow-y-auto pb-4">
                          {DESI_AVATARS.map((avatar) => (
                            <div 
                              key={avatar.seed}
                              onClick={() => {
                                setAvatarSeed(avatar.seed);
                                setCustomPhoto(null);
                                setShowAvatarSelector(false);
                              }}
                              className={`cursor-pointer rounded-lg border-2 ${avatarSeed === avatar.seed && !customPhoto ? 'border-chilli bg-yellow-50' : 'border-gray-200 hover:border-black'} p-2 flex flex-col items-center transition-all`}
                            >
                              <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 mb-1">
                                <img 
                                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatar.seed}`} 
                                  alt={avatar.label} 
                                  className="w-full h-full" 
                                />
                              </div>
                              <span className="text-xs font-bold uppercase">{avatar.label}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

              </motion.div>
            )}

            {/* STEP 3: LOCATION */}
            {step === 'location' && (
              <motion.div
                key="location"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.2, opacity: 0 }}
                className="text-center"
              >
                 <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-black flex items-center justify-center mb-6 relative animate-pulse">
                    <Compass className="w-12 h-12 text-chilli" />
                    <div className="absolute inset-0 border-4 border-turmeric rounded-full animate-ping opacity-20"></div>
                 </div>

                 <h2 className="text-3xl font-display text-black mb-4">Mera Nukkad</h2>
                 <p className="text-black/80 font-medium mb-8 border-l-4 border-black pl-4 text-left bg-white/50 p-2">
                   "Bhaiya, bina address ke pizza kaise aayega?" <br/>
                   <span className="text-xs uppercase font-bold text-gray-600 mt-2 block">We need your location to show local stalls.</span>
                 </p>

                 <button 
                   onClick={getLocation}
                   disabled={geoLoading}
                   className="w-full bg-chilli text-white font-display text-xl uppercase py-4 border-4 border-black shadow-hard flex items-center justify-center gap-3 hover:bg-red-700 transition-colors"
                 >
                   {geoLoading ? (
                     <span className="animate-spin">⌛</span>
                   ) : (
                     <MapPin className="w-6 h-6" />
                   )}
                   {geoLoading ? 'Dhoond raha hu...' : 'Nukkad Dhundo'}
                 </button>
              </motion.div>
            )}

            {/* STEP 4: DENIED (NIMBU MIRCHI) */}
            {step === 'denied' && (
               <motion.div
               key="denied"
               initial={{ rotate: -5, opacity: 0 }}
               animate={{ rotate: 0, opacity: 1 }}
               className="text-center"
             >
                {/* Nimbu Mirchi Graphic */}
                <div className="flex flex-col items-center justify-center mb-6 relative">
                   <div className="w-1 bg-gray-400 h-12 absolute -top-4"></div>
                   {/* Mirchi */}
                   <div className="flex gap-1 mb-[-10px] z-10">
                      <div className="text-green-600 transform -rotate-12"><Check className="w-8 h-8" style={{clipPath: 'polygon(0 0, 100% 0, 50% 100%)', height: '40px', width:'15px', backgroundColor: 'currentColor'}} /></div>
                      <div className="text-green-600 transform rotate-12"><Check className="w-8 h-8" style={{clipPath: 'polygon(0 0, 100% 0, 50% 100%)', height: '40px', width:'15px', backgroundColor: 'currentColor'}} /></div>
                   </div>
                   {/* Nimbu */}
                   <div className="z-20 text-turmeric bg-turmeric w-12 h-12 rounded-full border-2 border-black flex items-center justify-center shadow-lg">
                      <div className="w-2 h-2 bg-black/20 rounded-full"></div>
                   </div>
                   {/* Mirchi Bottom */}
                   <div className="flex gap-1 mt-[-10px] z-10">
                      <div className="text-chilli transform -rotate-6"><Check className="w-8 h-8" style={{clipPath: 'polygon(0 0, 100% 0, 50% 100%)', height: '50px', width:'18px', backgroundColor: 'currentColor'}} /></div>
                   </div>
                </div>

                <h2 className="text-2xl font-display text-chilli mb-4">Nazar Lag Gayi!</h2>
                <p className="font-bold text-black mb-6">
                  "Bhaiya, location ke bina bazaar nahi dikhega!" <br/>
                  <span className="text-sm font-normal">(Please enable location in browser settings)</span>
                </p>

                <button 
                  onClick={() => setStep('location')}
                  className="w-full bg-black text-white py-3 font-bold uppercase tracking-wider mb-3 hover:bg-gray-800"
                >
                  Phir se Try Karo
                </button>
                <button 
                   onClick={() => {
                     // Fallback to a default location (e.g. Delhi) for demo purposes
                     const defaultLocation = { latitude: 28.6139, longitude: 77.2090, address: 'Connaught Place, Delhi' };
                     updateLocation(defaultLocation);
                     const finalUser: User = {
                      id: 'user-' + Date.now(),
                      name: tempUser.name || 'Guest',
                      email: tempUser.email,
                      role: tempUser.role || 'grahak',
                      phone: phoneNumber,
                      photo: customPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${tempUser.name}`,
                      location: defaultLocation
                    };
                     login(finalUser);
                   }}
                   className="text-xs font-bold underline text-gray-700"
                >
                   Skip (Use Default Location)
                </button>
             </motion.div>
            )}

          </AnimatePresence>

        </div>
      </motion.div>
    </div>
  );
}