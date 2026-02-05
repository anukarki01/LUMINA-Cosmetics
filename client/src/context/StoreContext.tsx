"use client"
import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
}

interface StoreContextType {
    cart: CartItem[];
    wishlist: Product[];
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    toggleWishlist: (product: Product) => void;
    isInWishlist: (productId: number) => boolean;
    updateQuantity: (productId: number, quantity: number) => void;
    theme: 'radiance' | 'aesthetic-pink';
    toggleTheme: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<Product[]>([]);
    const [theme, setTheme] = useState<'radiance' | 'aesthetic-pink'>('radiance');

    // Load from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('lumina_cart');
        const savedWishlist = localStorage.getItem('lumina_wishlist');
        const savedTheme = localStorage.getItem('lumina_theme') as 'radiance' | 'aesthetic-pink';

        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        if (savedTheme) setTheme(savedTheme);
    }, []);

    // Save to localStorage when state changes
    useEffect(() => {
        localStorage.setItem('lumina_cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem('lumina_wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        localStorage.setItem('lumina_theme', theme);
        document.documentElement.classList.remove('radiance', 'aesthetic-blue', 'aesthetic-pink');
        document.documentElement.classList.add(theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'radiance' ? 'aesthetic-pink' : 'radiance');
    };

    const addToCart = (product: Product, quantity: number = 1) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }
            return [...prevCart, { ...product, quantity }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId: number, quantity: number) => {
        if (quantity < 1) return;
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => setCart([]);

    const toggleWishlist = (product: Product) => {
        setWishlist(prev => {
            const exists = prev.find(p => p.id === product.id);
            if (exists) {
                return prev.filter(p => p.id !== product.id);
            }
            return [...prev, product];
        });
    };

    const isInWishlist = (productId: number) => {
        return wishlist.some(p => p.id === productId);
    };

    return (
        <StoreContext.Provider value={{
            cart,
            wishlist,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            toggleWishlist,
            isInWishlist,
            theme,
            toggleTheme
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
};
