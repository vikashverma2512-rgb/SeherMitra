import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Sparkles, Box, CheckCircle, Clock, X, BookOpen, PenTool } from 'lucide-react';
import { generateJobDescription } from '../services/geminiService';

const VendorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'hiring'>('inventory');
  
  // Inventory State
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Artisan Burger', price: 120, stock: true },
    { id: 2, name: 'Truffle Fries', price: 80, stock: true },
    { id: 3, name: 'Cola Zero', price: 40, stock: true },
  ]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  // Hiring Form State
  const [jobRole, setJobRole] = useState('');
  const [jobWage, setJobWage] = useState('');
  const [jobReqs, setJobReqs] = useState('');
  const [generatedDesc, setGeneratedDesc] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = async () => {
    if (!jobRole) return;
    setIsGenerating(true);
    const desc = await generateJobDescription(jobRole, jobWage, jobReqs);
    setGeneratedDesc(desc);
    setIsGenerating(false);
  };

  const handleAddItem = () => {
    if (!newItemName || !newItemPrice) return;
    
    const newItem = {
      id: Date.now(),
      name: newItemName,
      price: parseFloat(newItemPrice) || 0,
      stock: true
    };

    setInventory([...inventory, newItem]);
    setNewItemName('');
    setNewItemPrice('');
    setShowAddModal(false);
  };

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative">
      
      {/* Header - Ledger Style */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b-4 border-black pb-6 bg-white p-6 shadow-hard rounded-lg">
        <div>
          <h2 className="text-4xl font-display text-black mb-2">Mera Galla (Dashboard)</h2>
          <p className="text-gray-600 font-medium flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> Dukaan ka Hisaab-Kitaab
          </p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-6 py-2 border-2 border-black font-bold uppercase tracking-wide transition-all shadow-hard-sm ${activeTab === 'inventory' ? 'bg-turmeric text-black' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
          >
            Maal (Stock)
          </button>
          <button 
             onClick={() => setActiveTab('orders')}
            className={`px-6 py-2 border-2 border-black font-bold uppercase tracking-wide transition-all shadow-hard-sm ${activeTab === 'orders' ? 'bg-rani text-white' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
          >
            Order Aaye
          </button>
          <button 
             onClick={() => setActiveTab('hiring')}
            className={`px-6 py-2 border-2 border-black font-bold uppercase tracking-wide transition-all shadow-hard-sm ${activeTab === 'hiring' ? 'bg-indigo text-white' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
          >
            Chhotu Chahiye
          </button>
        </div>
      </div>

      {/* Content Area */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'inventory' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Add New Item Card */}
            <div 
              onClick={() => setShowAddModal(true)}
              className="border-4 border-dashed border-gray-400 rounded-lg flex flex-col items-center justify-center p-12 text-gray-500 hover:border-black hover:text-black hover:bg-turmeric/20 cursor-pointer transition-all duration-300 bg-white"
            >
              <Plus className="w-12 h-12 mb-4" />
              <span className="font-display text-xl">Naya Item Jodo</span>
            </div>
            
            {/* Inventory Items */}
            {inventory.map((item) => (
               <motion.div 
                layout
                key={item.id} 
                className="bg-white p-6 rounded-none border-2 border-black shadow-hard flex items-center justify-between group hover:-translate-y-1 transition-transform"
               >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-200 border-2 border-black flex items-center justify-center text-gray-500">
                      <Box className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl text-black">{item.name}</h4>
                      <p className="text-sm font-bold text-gray-500">₹{item.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className={`w-4 h-4 rounded-full border border-black ${item.stock ? 'bg-green-500' : 'bg-red-500'}`}></div>
                     <span className="text-sm font-bold uppercase">{item.stock ? 'Hai' : 'Nahi'}</span>
                  </div>
               </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
           <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
             {['Received', 'Pak Raha Hai', 'Taiyaar'].map((status, i) => (
               <div key={status} className={`min-w-[300px] border-2 border-black shadow-hard rounded-lg p-4 ${i === 0 ? 'bg-white' : i === 1 ? 'bg-yellow-50' : 'bg-green-50'}`}>
                 <div className="flex items-center justify-between mb-4 border-b-2 border-black pb-2">
                    <h3 className="font-display text-xl">{status}</h3>
                    <span className="bg-black text-white px-2 py-1 text-xs font-bold rounded-full">3</span>
                 </div>
                 <div className="space-y-3">
                   {[1, 2, 3].map(order => (
                     <div key={order} draggable className="bg-white p-4 border border-black shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow relative">
                       <div className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                       <div className="flex justify-between items-start mb-2">
                         <span className="font-bold text-black font-mono">#ORD-{order}23</span>
                         <span className="text-xs text-gray-500 font-bold">2m ago</span>
                       </div>
                       <p className="text-sm text-gray-800 mb-3 border-l-2 border-gray-300 pl-2">2x Burgers, 1x Fries</p>
                       <div className="flex gap-2">
                         <button className="flex-1 text-xs bg-black text-white py-2 font-bold hover:bg-gray-800 uppercase tracking-wider">Dekho</button>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             ))}
           </div>
        )}

        {activeTab === 'hiring' && (
          <div className="max-w-2xl mx-auto bg-white border-4 border-black shadow-hard p-8 relative">
             <div className="absolute -top-4 -right-4 bg-turmeric border-2 border-black px-4 py-2 shadow-hard-sm font-bold transform rotate-3">
                Powered by AI Munim
             </div>

             <div className="flex items-center gap-4 mb-8">
               <div className="p-4 bg-indigo border-2 border-black shadow-hard-sm text-white">
                 <PenTool className="w-8 h-8" />
               </div>
               <div>
                 <h3 className="text-2xl font-display text-black">Parcha Banayein</h3>
                 <p className="text-sm font-medium text-gray-500">Gemini will write the perfect ad for your helper.</p>
               </div>
             </div>

             <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-black uppercase tracking-wide mb-2">Kaam Kya Hai? (Role)</label>
                  <input 
                    type="text" 
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    placeholder="e.g., Saturday Grill Master"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-black focus:ring-0 focus:bg-white outline-none font-bold"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm font-bold text-black uppercase tracking-wide mb-2">Paisa (Wage)</label>
                      <input 
                        type="text" 
                        value={jobWage}
                        onChange={(e) => setJobWage(e.target.value)}
                        placeholder="₹500/day"
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black focus:ring-0 focus:bg-white outline-none font-bold"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-bold text-black uppercase tracking-wide mb-2">Zaroorat (Reqs)</label>
                      <input 
                        type="text" 
                        value={jobReqs}
                        onChange={(e) => setJobReqs(e.target.value)}
                        placeholder="Tez, Mehnati"
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-black focus:ring-0 focus:bg-white outline-none font-bold"
                      />
                   </div>
                </div>

                <div className="flex justify-end">
                   <button 
                     onClick={handleGenerateAI}
                     disabled={isGenerating}
                     className="flex items-center gap-2 text-indigo font-bold text-sm hover:text-black disabled:opacity-50 uppercase tracking-wide"
                   >
                     <Sparkles className="w-4 h-4" />
                     {isGenerating ? 'Munim Ji soch rahe hain...' : 'Likh ke do (Generate)'}
                   </button>
                </div>

                <div>
                   <label className="block text-sm font-bold text-black uppercase tracking-wide mb-2">Ad Preview</label>
                   <textarea 
                      value={generatedDesc}
                      onChange={(e) => setGeneratedDesc(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-yellow-50 border-2 border-black outline-none font-medium italic"
                      placeholder="AI generated description will appear here..."
                   />
                </div>

                <button className="w-full bg-chilli text-white py-4 font-display text-xl uppercase tracking-widest border-2 border-black shadow-hard hover:translate-y-1 hover:shadow-none transition-all">
                  Chowk Pe Lagao (Post Job)
                </button>
             </div>
          </div>
        )}
      </motion.div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[80]"
              onClick={() => setShowAddModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto max-w-md h-fit bg-white border-4 border-black p-8 z-[90] shadow-hard-xl"
            >
              <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
                <h3 className="text-2xl font-display text-black">Naya Maal</h3>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-2 bg-black text-white hover:bg-gray-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-black uppercase mb-2">Naam</label>
                  <input 
                    type="text" 
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="e.g. Special Sandwich"
                    className="w-full px-4 py-3 border-2 border-black focus:bg-yellow-50 outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-black uppercase mb-2">Daam (₹)</label>
                  <input 
                    type="number" 
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full px-4 py-3 border-2 border-black focus:bg-yellow-50 outline-none font-bold"
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-3 border-2 border-black font-bold uppercase hover:bg-gray-100 transition-colors"
                  >
                    Roko
                  </button>
                  <button 
                    onClick={handleAddItem}
                    disabled={!newItemName || !newItemPrice}
                    className="flex-1 py-3 bg-black text-white border-2 border-black font-bold uppercase hover:bg-turmeric hover:text-black disabled:opacity-50 transition-colors shadow-hard-sm"
                  >
                    Jodo
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VendorDashboard;