"use client"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";

export default function Header() {
    const { cart, wishlist, theme, toggleTheme } = useStore();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const wishlistCount = wishlist.length;

    const pathname = usePathname();

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
        { name: "Blog", href: "/blog" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-accent">
            <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-3 group">
                    <img src="/assets/logo.png" alt="LUMINA" className={`h-8 md:h-10 w-auto group-hover:scale-110 transition-transform ${theme === 'radiance' ? 'brightness-0 invert' : ''}`} />
                    <span className="text-xl md:text-2xl font-serif tracking-[0.2em] text-primary group-hover:text-secondary transition-colors uppercase">Lumina</span>
                </Link>

                <div className="hidden lg:flex space-x-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-[10px] uppercase tracking-widest transition-colors font-bold ${pathname === link.href ? 'text-secondary' : 'text-primary/70 hover:text-secondary'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center space-x-4 md:space-x-8">
                    <Link href="/wishlist" className="relative p-1 text-primary hover:text-secondary transition-colors">
                        <span className="text-xl">♡</span>
                        {wishlistCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-secondary text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>
                    <Link href="/cart" className="relative p-1 text-primary hover:text-secondary transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-secondary text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <button
                        onClick={toggleTheme}
                        className="p-2 text-primary hover:text-secondary transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'radiance' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        )}
                    </button>
                    <Link href="/login" className="hidden lg:block text-[10px] uppercase tracking-widest bg-primary text-on-primary px-4 py-2 hover:bg-secondary hover:text-on-secondary transition-all font-bold">Login</Link>

                    <button
                        className="lg:hidden p-1 text-primary"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Backdrop */}
            <div
                className={`lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Navigation Sidebar */}
            <div className={`lg:hidden fixed top-0 right-0 h-screen w-[280px] bg-background border-l border-accent z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col p-10 space-y-8">
                    <button onClick={() => setIsMenuOpen(false)} className="self-end text-primary mb-10">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-sm uppercase tracking-[0.3em] text-primary font-bold hover:text-secondary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-[10px] uppercase tracking-widest bg-primary text-on-primary px-8 py-4 text-center font-bold"
                    >
                        Login
                    </Link>
                </div>
            </div>
        </header>
    )
}
