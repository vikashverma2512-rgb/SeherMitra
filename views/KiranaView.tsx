import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Product } from '../types';
import { Scale, ScrollText, Plus, ShoppingBag, X, Check } from 'lucide-react';

// --- Mock Data ---
const BULK_ITEMS: Product[] = [
  { id: 'k1', name: 'Sharbati Atta', price: 450, unit: 'packet', description: '10kg Sack, Chakki Fresh', image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?q=80&w=400&auto=format&fit=crop', vendorId: 'k_ven1', category: 'kirana_bulk', inStock: true },
  { id: 'k2', name: 'Basmati Rice', price: 900, unit: 'packet', description: '5kg Royal Grain', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&auto=format&fit=crop', vendorId: 'k_ven1', category: 'kirana_bulk', inStock: true },
  { id: 'k3', name: 'Toor Dal', price: 180, unit: 'kg', description: 'Unpolished, Organic', image: 'https://images.unsplash.com/photo-1585996683832-b7b5d172e297?q=80&w=400&auto=format&fit=crop', vendorId: 'k_ven1', category: 'kirana_bulk', inStock: true },
  { id: 'k4', name: 'Mustard Oil', price: 160, unit: 'L', description: 'Kachi Ghani, Pure', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd0347?q=80&w=400&auto=format&fit=crop', vendorId: 'k_ven1', category: 'kirana_bulk', inStock: true },
  { id: 'k5', name: 'Sugar (Cheeni)', price: 45, unit: 'kg', description: 'Sulphur free', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400&auto=format&fit=crop', vendorId: 'k_ven1', category: 'kirana_bulk', inStock: true },
];

const SACHET_ITEMS: Product[] = [
  { id: 's1', name: 'Clinic Plus', price: 2, unit: 'pc', description: 'Shampoo Sachet', image: 'https://m.media-amazon.com/images/I/51+tX5k3w+L._SL1000_.jpg', vendorId: 'k_ven1', category: 'kirana_sachet', inStock: true },
  { id: 's2', name: 'Tata Salt', price: 5, unit: 'packet', description: 'Chhota Packet', image: 'https://m.media-amazon.com/images/I/61N+gXyHw+L._SL1000_.jpg', vendorId: 'k_ven1', category: 'kirana_sachet', inStock: true },
  { id: 's3', name: 'Nescafe', price: 10, unit: 'pc', description: 'Coffee Pouch', image: 'https://m.media-amazon.com/images/I/61y8a4+x+IL._SL1500_.jpg', vendorId: 'k_ven1', category: 'kirana_sachet', inStock: true },
  { id: 's4', name: 'Hing', price: 10, unit: 'pc', description: 'Strong Asafoetida', image: 'https://m.media-amazon.com/images/I/61g+2+0+0+L._SL1500_.jpg', vendorId: 'k_ven1', category: 'kirana_sachet', inStock: true },
  { id: 's5', name: 'Maggie Masala', price: 5, unit: 'packet', description: 'Magic Masala', image: 'https://m.media-amazon.com/images/I/61y+2+0+0+L._SL1500_.jpg', vendorId: 'k_ven1', category: 'kirana_sachet', inStock: true },
  { id: 's6', name: 'Eno', price: 8, unit: 'packet', description: 'Lemon Flavor', image: 'https://m.media-amazon.com/images/I/61y+2+0+0+L._SL1500_.jpg', vendorId: 'k_ven1', category: 'kirana_sachet', inStock: true },
];

// --- Components ---

const KiranaBulkCard: React.FC<{ item: Product }> = ({ item }) => {
  const addToCart = useStore((state) => state.addToCart);
  const [isWeighing, setIsWeighing] = useState(false);

  const handleAddToCart = () => {
    setIsWeighing(true);
    addToCart(item);
    // Reset animation state after it plays (0.8s matches transition duration)
    setTimeout(() => setIsWeighing(false), 800);
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white border-4 border-dukanGreen rounded-xl overflow-hidden shadow-hard flex flex-col relative group"
    >
      <div className="h-48 overflow-hidden bg-gray-100 relative">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute bottom-0 left-0 bg-mustard text-black font-bold px-3 py-1 border-t-2 border-r-2 border-black text-xs uppercase tracking-wide">
          {item.description}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col justify-between bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')]">
        <div>
           <h4 className="text-xl font-display text-black leading-tight mb-1">{item.name}</h4>
           <p className="text-dukanGreen font-bold text-lg">₹{item.price} <span className="text-sm text-gray-600 font-medium">/ {item.unit}</span></p>
        </div>

        <div className="mt-4 pt-4 border-t-2 border-dashed border-gray-400 flex items-center justify-between">
           <div className="flex items-center gap-2 text-gray-600 text-sm font-bold">
              <motion.div
                animate={isWeighing ? { rotate: [0, -25, 20, -10, 5, 0] } : { rotate: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="origin-center"
              >
                <Scale className={`w-5 h-5 ${isWeighing ? 'text-chilli' : 'text-gray-600'}`} />
              </motion.div>
              <span className={isWeighing ? 'text-chilli' : ''}>
                {isWeighing ? 'Tol raha hu...' : 'Tula Sahi Hai'}
              </span>
           </div>
           <button 
             onClick={handleAddToCart}
             className="w-10 h-10 bg-dukanGreen text-white flex items-center justify-center border-2 border-black shadow-hard-sm active:shadow-none active:translate-y-1 transition-all rounded-full"
           >
             <Plus className="w-6 h-6" />
           </button>
        </div>
      </div>
    </motion.div>
  );
};

const KiranaView: React.FC = () => {
  const addToCart = useStore((state) => state.addToCart);
  const [isParchaOpen, setIsParchaOpen] = useState(false);
  const [parchaText, setParchaText] = useState('');
  const [processingParcha, setProcessingParcha] = useState(false);

  const handleParchaSubmit = () => {
    setProcessingParcha(true);
    // Mock processing logic
    setTimeout(() => {
      setProcessingParcha(false);
      setIsParchaOpen(false);
      // Mock adding items
      addToCart(BULK_ITEMS[0]);
      addToCart(BULK_ITEMS[2]);
      alert("Added 2 items from your Parcha!");
      setParchaText('');
    }, 1500);
  };

  return (
    <div className="bg-basmati min-h-screen relative overflow-hidden">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('https://www.transparenttextures.com/patterns/woven.png')] z-0"></div>

      {/* Header */}
      <div className="bg-dukanGreen text-basmati p-6 border-b-8 border-mustard shadow-hard relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-white tracking-wide" style={{ textShadow: '3px 3px 0px #000' }}>
              Kirana Bazaar
            </h2>
            <p className="text-mustard font-bold font-body text-lg uppercase tracking-wider mt-1">
              "Sasta, Sundar, Tikau"
            </p>
          </div>
          
          <button 
            onClick={() => setIsParchaOpen(true)}
            className="bg-basmati text-black px-6 py-3 font-display text-xl uppercase tracking-wider border-4 border-black shadow-hard hover:bg-mustard hover:scale-105 transition-all flex items-center gap-2"
          >
            <ScrollText className="w-6 h-6" />
            Parcha Likho (Quick List)
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 relative z-10">
        
        {/* Main Grid - "Godaam" (Warehouse/Bulk) */}
        <div className="flex-1">
           <div className="flex items-center gap-3 mb-8">
             <div className="bg-mustard p-2 border-2 border-black shadow-hard-sm">
               <ShoppingBag className="w-6 h-6 text-black" />
             </div>
             <h3 className="text-3xl font-display text-dukanGreen underline decoration-mustard decoration-4 underline-offset-4">
               Mahine ka Rashan (Monthly Bulk)
             </h3>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
             {BULK_ITEMS.map((item) => (
               <KiranaBulkCard key={item.id} item={item} />
             ))}
           </div>
        </div>

        {/* Right Sidebar - "Latkan" (Hanging Items) */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="sticky top-24">
             <div className="bg-black text-white p-3 text-center font-display text-xl uppercase tracking-widest border-b-4 border-mustard shadow-hard mb-4">
                Chhota Packet
             </div>
             
             {/* The Hanging Strip Visual */}
             <div className="flex flex-col items-center space-y-2 pb-12">
               {/* The Hook */}
               <div className="w-4 h-8 border-l-4 border-t-4 border-gray-800 rounded-tl-full ml-4"></div>
               
               {/* The Strip */}
               <div className="w-16 bg-red-600/80 p-1 pb-4 rounded-b-lg shadow-xl flex flex-col items-center gap-2 border-x-2 border-red-800 min-h-[500px]">
                  {SACHET_ITEMS.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ rotate: Math.random() * 4 - 2 }}
                      whileHover={{ scale: 1.1, rotate: 0 }}
                      className="relative w-32 -ml-0 bg-white p-2 border-2 border-gray-300 shadow-md cursor-pointer hover-swing group"
                      style={{ zIndex: 10 - index }}
                      onClick={() => addToCart(item)}
                    >
                       {/* Hole punch visual */}
                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-900 rounded-full border-2 border-white"></div>
                       
                       <div className="mt-2 text-center">
                         <div className="text-[10px] font-bold text-gray-500 uppercase">{item.name}</div>
                         <div className="font-display text-lg text-red-600 leading-none">₹{item.price}</div>
                       </div>
                       
                       <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="bg-green-500 text-white p-1 rounded-full shadow-sm">
                           <Plus className="w-3 h-3" />
                         </div>
                       </div>
                    </motion.div>
                  ))}
               </div>
             </div>
          </div>
        </div>

      </div>

      {/* Parcha Modal */}
      <AnimatePresence>
        {isParchaOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
              onClick={() => setIsParchaOpen(false)}
            />
            <motion.div
               initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
               animate={{ opacity: 1, scale: 1, rotate: 0 }}
               exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
               className="fixed inset-0 m-auto max-w-lg h-fit bg-[#fffef0] p-8 z-[90] shadow-hard-xl border-4 border-black"
               style={{ backgroundImage: "repeating-linear-gradient(#fffef0, #fffef0 24px, #9198e5 25px)" }} // Ledger lines
            >
               <div className="flex justify-between items-start mb-6">
                 <div>
                   <h3 className="text-3xl font-display text-black">Ghar ka Parcha</h3>
                   <p className="text-sm text-gray-600 font-bold">Type list item by item (e.g. 2kg Atta)</p>
                 </div>
                 <button onClick={() => setIsParchaOpen(false)}>
                   <X className="w-8 h-8 text-black hover:text-red-600" />
                 </button>
               </div>

               <textarea 
                 value={parchaText}
                 onChange={(e) => setParchaText(e.target.value)}
                 className="w-full h-64 bg-transparent border-none outline-none text-xl font-display text-blue-900 leading-[25px] resize-none p-0"
                 placeholder="1. Aadha kilo Dal&#10;2. 1L Tel&#10;3. 2 packet Maggi..."
                 autoFocus
               />

               <div className="flex justify-end mt-6">
                 <button 
                   onClick={handleParchaSubmit}
                   disabled={processingParcha || !parchaText}
                   className="bg-dukanGreen text-white px-8 py-3 font-bold text-lg uppercase tracking-widest border-2 border-black shadow-hard hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 disabled:shadow-none"
                 >
                   {processingParcha ? 'Mila Raha Hoon...' : 'Saman Bandho (Add)'}
                 </button>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default KiranaView;