"use client"
import Link from "next/link"
import { useStore } from "@/context/StoreContext"
import ProductCard from "@/components/ProductCard"

export default function Wishlist() {
    const { wishlist } = useStore();

    return (
        <div className="min-h-screen bg-background pb-24 pt-32">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-serif text-primary mb-4">Your Wishlist</h1>
                    <p className="text-primary/60 uppercase tracking-widest text-xs">
                        Saved items for your ritual.
                    </p>
                </div>

                {wishlist.length === 0 ? (
                    <div className="text-center py-20 bg-accent/5 border border-dashed border-accent">
                        <p className="text-primary/50 mb-8 uppercase tracking-widest text-xs">Your wishlist is empty</p>
                        <Link
                            href="/shop"
                            className="inline-block bg-primary text-on-primary px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-colors"
                        >
                            Return to Shop
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
                        {wishlist.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
