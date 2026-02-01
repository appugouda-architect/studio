'use client';

import {
  createContext,
  useReducer,
  ReactNode,
  useEffect,
  useCallback,
} from 'react';
import type { CartItem, Product } from '@/lib/types';

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product, quantity: number, selectedVariants: {[key: string]: string} } }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_STATE'; payload: CartState };

type CartContextType = {
  state: CartState;
  addItem: (product: Product, quantity: number, selectedVariants: {[key: string]: string}) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getCartTotal: () => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity, selectedVariants } = action.payload;

      const variantKey = Object.entries(selectedVariants).sort().map(([key, value]) => `${key}:${value}`).join('|');
      const cartItemId = `${product.id}|${variantKey}`;

      const existingItemIndex = state.items.findIndex(
        (item) => item.id === cartItemId
      );

      let price = product.basePrice;
      Object.keys(selectedVariants).forEach(variantType => {
        const option = product.variants[variantType]?.options.find(opt => opt.value === selectedVariants[variantType]);
        if(option) price += option.priceModifier;
      })

      if (existingItemIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += quantity;
        return { ...state, items: updatedItems };
      } else {
        const newItem: CartItem = {
          id: cartItemId,
          productId: product.id,
          name: product.name,
          price,
          quantity,
          selectedVariants,
          image: { id: product.imageId, imageUrl: `https://picsum.photos/seed/${product.imageId.split('_')[1]}/100/100`, description: '', imageHint: '' }
        };
        return { ...state, items: [...state.items, newItem] };
      }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };
    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== id),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'SET_STATE':
      return action.payload;
    default:
      return state;
  }
};

const CART_STORAGE_KEY = 'apex-ecomm-cart';

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(storedCart) });
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }, [state]);

  const addItem = useCallback((product: Product, quantity: number, selectedVariants: {[key: string]: string}) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity, selectedVariants } });
  }, []);
  const removeItem = useCallback((id: string) => dispatch({ type: 'REMOVE_ITEM', payload: { id } }), []);
  const updateQuantity = useCallback((id: string, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);
  const getItemCount = useCallback(() => state.items.reduce((sum, item) => sum + item.quantity, 0), [state.items]);
  const getCartTotal = useCallback(() => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0), [state.items]);

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemCount,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartContext };
