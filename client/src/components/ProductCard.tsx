"use client"
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    badge?: string;
}

export default function ProductCard({ id, name, price, image, category, badge }: ProductCardProps) {
    const { addToCart, toggleWishlist, isInWishlist } = useStore();
    const isWishlisted = isInWishlist(id);

    return (
        <div className="group cursor-pointer relative">
            <Link href={`/product/${id}`}>
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-accent/20 font-sans">
                    {badge && (
                        <div className="absolute top-4 left-4 z-20 bg-secondary text-on-secondary text-[8px] uppercase tracking-[0.2em] font-bold px-3 py-1.5 shadow-sm">
                            {badge}
                        </div>
                    )}
                    <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${image})` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                    <div className="absolute bottom-6 left-0 right-0 px-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                addToCart({ id, name, price, image, category });
                            }}
                            className="w-full bg-white text-[#2D1A12] py-3 text-xs uppercase tracking-widest font-bold shadow-xl hover:bg-secondary hover:text-white transition-colors"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </Link>

            <button
                onClick={() => toggleWishlist({ id, name, price, image, category })}
                className={`absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${isWishlisted ? 'text-red-500' : 'text-primary/40 hover:text-secondary'}`}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
                <span className="text-xl leading-none">{isWishlisted ? '❤️' : '🤍'}</span>
            </button>
            <div className="text-center md:text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary/50 mb-2">{category}</p>
                <h4 className="text-lg font-serif mb-2 text-primary group-hover:text-secondary transition-colors">{name}</h4>
                <p className="font-bold text-secondary text-lg">Rs. {price.toLocaleString()}</p>
            </div>
        </div>
    );
}
