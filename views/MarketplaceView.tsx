import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Flame } from 'lucide-react';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Artisan Wagyu Burger',
    description: 'Double patty, truffle mayo, brioche bun. Locally sourced beef.',
    price: 350,
    image: 'https://picsum.photos/400/400?random=1',
    vendorId: 'v1',
    category: 'food',
    inStock: true,
  },
  {
    id: '2',
    name: 'Spicy Tuna Taco Trio',
    description: 'Fresh bluefin tuna, jalapeño slaw, crispy corn shell.',
    price: 280,
    image: 'https://picsum.photos/400/400?random=2',
    vendorId: 'v2',
    category: 'food',
    inStock: true,
  },
  {
    id: '3',
    name: 'Organic Kale Smoothie',
    description: 'Kale, apple, ginger, lemon. Cold pressed daily.',
    price: 150,
    image: 'https://picsum.photos/400/400?random=3',
    vendorId: 'v3',
    category: 'grocery',
    inStock: true,
  },
  {
    id: '4',
    name: 'Sourdough Loaf',
    description: '48-hour fermentation, rustic crust, soft interior.',
    price: 120,
    image: 'https://picsum.photos/400/400?random=4',
    vendorId: 'v4',
    category: 'grocery',
    inStock: false,
  },
    {
    id: '5',
    name: 'Truffle Fries',
    description: 'Hand-cut fries, parmesan, white truffle oil.',
    price: 180,
    image: 'https://picsum.photos/400/400?random=5',
    vendorId: 'v1',
    category: 'food',
    inStock: true,
  },
  {
    id: '6',
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha, oat milk, honey.',
    price: 200,
    image: 'https://picsum.photos/400/400?random=6',
    vendorId: 'v3',
    category: 'food',
    inStock: true,
  },
];

const MarketplaceView: React.FC = () => {
  return (
    <div className="pb-12 min-h-screen">
      {/* Garama Garam Ticker */}
      <div className="bg-chilli border-y-4 border-black py-2 overflow-hidden relative z-20">
        <div className="flex animate-marquee whitespace-nowrap">
           {[1,2,3,4,5].map(i => (
             <div key={i} className="flex items-center gap-4 mx-8 text-white font-bold uppercase tracking-wider">
               <Flame className="w-5 h-5 text-turmeric fill-current animate-pulse" />
               <span>Sharma Ji's Jalebis are frying NOW!</span>
               <span className="text-black">•</span>
               <span>Raju's Momos: Fresh Batch 5:00 PM</span>
               <span className="text-black">•</span>
               <span>50% OFF on Bananas at Stall #42</span>
             </div>
           ))}
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-6xl font-display text-indigo tracking-tight mb-2 drop-shadow-sm">
            Local Bazaar
          </h2>
          <p className="text-lg font-medium text-gray-600 mb-6 bg-white inline-block px-2 transform -rotate-1 border border-black shadow-hard-sm">
            Within 5km • <span className="text-chilli font-bold">Thelewale & Kirana</span>
          </p>
          
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
             {['Sab Kuch (All)', 'Chatpati Chaat', 'Rashan (Grocery)', 'Thanda (Drinks)', 'Meetha (Sweet)'].map((cat, i) => (
               <button key={cat} className={`px-6 py-3 rounded-none border-2 border-black font-bold text-sm tracking-wider uppercase transition-all shadow-hard-sm
               ${i === 0 ? 'bg-black text-white hover:bg-gray-800' : 'bg-white text-black hover:bg-turmeric'}`}>
                 {cat}
               </button>
             ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketplaceView;