import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, ProductVariant } from '@/types/marketplace';

interface CartItem {
  id: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  unitPrice: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  
  // Computed
  getItemCount: () => number;
  getSubtotal: () => number;
  getItemsByStore: () => Map<string, CartItem[]>;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity = 1, variant) => {
        const items = get().items;
        const itemId = variant ? `${product.id}-${variant.id}` : product.id;
        const existingItem = items.find(item => item.id === itemId);
        
        const unitPrice = (product.sale_price || product.price) + (variant?.additional_price || 0);
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === itemId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [...items, {
              id: itemId,
              product,
              variant,
              quantity,
              unitPrice,
            }],
          });
        }
      },
      
      removeItem: (itemId) => {
        set({ items: get().items.filter(item => item.id !== itemId) });
      },
      
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        });
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      
      getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      
      getSubtotal: () => get().items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      ),
      
      getItemsByStore: () => {
        const storeMap = new Map<string, CartItem[]>();
        get().items.forEach(item => {
          const storeId = item.product.store_id;
          const existing = storeMap.get(storeId) || [];
          storeMap.set(storeId, [...existing, item]);
        });
        return storeMap;
      },
    }),
    {
      name: 'tindaph-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
