import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product, ViewState, User, Location } from './types';

interface AppState {
  currentView: ViewState;
  cart: CartItem[];
  isCartOpen: boolean;
  user: User | null;
  isAuthenticated: boolean;
  language: 'en' | 'hi';
  
  setView: (view: ViewState) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  toggleCart: () => void;
  login: (user: User) => void;
  logout: () => void;
  updateLocation: (location: Location) => void;
  updateUser: (updates: Partial<User>) => void;
  setLanguage: (lang: 'en' | 'hi') => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      currentView: 'landing',
      cart: [],
      isCartOpen: false,
      user: null,
      isAuthenticated: false,
      language: 'hi',

      setView: (view) => set({ currentView: view }),
      
      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
              ),
              isCartOpen: true,
            };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }], isCartOpen: true };
        }),
        
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),
        
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      
      login: (user) => set({ user, isAuthenticated: true }),
      
      logout: () => {
        set({ user: null, isAuthenticated: false, currentView: 'landing', cart: [] });
      },
      
      updateLocation: (location) => 
        set((state) => (state.user ? { user: { ...state.user, location } } : {})),

      updateUser: (updates) => 
        set((state) => (state.user ? { user: { ...state.user, ...updates } } : {})),

      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'sehermitra-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated, 
        language: state.language,
        cart: state.cart 
      }),
    }
  )
);