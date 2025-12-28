import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Tag } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../store';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addToCart = useStore((state) => state.addToCart);

  return (
    <motion.div
      whileHover={{ y: -5, rotate: 1 }}
      className="group relative bg-white border-4 border-black shadow-hard rounded-lg overflow-hidden flex flex-col"
    >
      {/* Hand-painted styled ribbon */}
      <div className="absolute top-3 left-3 z-10 bg-turmeric border-2 border-black px-3 py-1 shadow-hard-sm transform -rotate-2">
         <span className="font-bold text-xs uppercase tracking-wider text-black">
           {product.category}
         </span>
      </div>

      <div className="relative h-56 overflow-hidden border-b-4 border-black">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="absolute bottom-0 right-0 bg-chilli text-white px-4 py-2 border-t-4 border-l-4 border-black font-display text-xl">
          ₹{product.price}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between bg-texture">
        <div>
          <h3 className="text-xl font-display text-black mb-2 leading-tight">
            {product.name}
          </h3>
          <p className="text-sm font-medium text-gray-600 mb-4 font-body border-l-2 border-gray-300 pl-2">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs font-bold px-2 py-1 border-2 border-black ${product.inStock ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}>
            {product.inStock ? '🟢 HAAN HAI' : '🔴 KHATAM'}
          </span>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-12 h-12 flex items-center justify-center rounded-none bg-indigo border-2 border-black text-white shadow-hard-sm hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all active:bg-black"
            aria-label="Add to Cart"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;