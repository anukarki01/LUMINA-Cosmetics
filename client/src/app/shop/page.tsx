"use client"
import { useState } from "react"
import ProductCard from "@/components/ProductCard"

const MOCK_PRODUCTS = [
    { id: 1, name: "Luxury Serum", price: 8500, category: "Skincare", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", badge: "Best Seller" },
    { id: 2, name: "Hydrating Moisturizer", price: 4500, category: "Skincare", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Matte Lipstick", price: 2500, category: "Makeup", image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800", badge: "Trending" },
    { id: 4, name: "Velvet Foundation", price: 5500, category: "Makeup", image: "https://images.unsplash.com/photo-1599733589046-10c005739ef0?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Glow Night Cream", price: 9500, category: "Skincare", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800", badge: "New" },
    { id: 6, name: "Silk Shampoo", price: 3500, category: "Haircare", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800" },
    { id: 7, name: "Gold Face Oil", price: 12500, category: "Skincare", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800", badge: "Luxury" },
    { id: 8, name: "Rosy Blush", price: 1800, category: "Makeup", image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800" },
    { id: 9, name: "Crystal Cleanser", price: 3200, category: "Skincare", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800" },
    { id: 10, name: "Silk Eye Mask", price: 4200, category: "Skincare", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba496?auto=format&fit=crop&q=80&w=800" },
];

export default function Shop() {
    const [activeCategory, setActiveCategory] = useState("All")
    const [priceRange, setPriceRange] = useState(20000)
    const [sortBy, setSortBy] = useState("Newest")

    const categories = ["All", "Skincare", "Makeup", "Haircare"]

    let filteredProducts = MOCK_PRODUCTS
        .filter(p => activeCategory === "All" || p.category === activeCategory)
        .filter(p => p.price <= priceRange);

    if (sortBy === "Price Low-High") {
        filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    } else if (sortBy === "Price High-Low") {
        filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    return (
        <div className="min-h-screen bg-background pb-24">
            <div className="bg-accent/10 py-20 border-b border-accent">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl font-serif text-primary mb-4">Our Collection</h1>
                    <p className="text-primary/60 max-w-lg mx-auto uppercase tracking-widest text-xs">
                        Exquisite beauty essentials for your daily ritual.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-12">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* Sidebar */}
                    <aside className="w-full md:w-64 space-y-8">
                        <div>
                            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-primary border-b border-accent pb-2">Categories</h3>
                            <ul className="space-y-4">
                                {categories.map(cat => (
                                    <li key={cat}>
                                        <button
                                            onClick={() => setActiveCategory(cat)}
                                            className={`text-sm tracking-wide transition-colors ${activeCategory === cat ? 'text-secondary font-bold underline decoration-secondary underline-offset-4' : 'text-primary/60 hover:text-secondary'}`}
                                        >
                                            {cat}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-primary border-b border-accent pb-2">Price Range</h3>
                            <div className="space-y-4">
                                <input
                                    type="range"
                                    className="w-full accent-secondary h-1.5 bg-accent/30 rounded-lg appearance-none cursor-pointer"
                                    min="0"
                                    max="20000"
                                    step="500"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                                />
                                <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-primary">
                                    <span>Rs. 0</span>
                                    <span>Rs. {priceRange.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-12 py-4 border-b border-accent/20">
                            <p className="text-[10px] uppercase tracking-widest font-bold text-primary/60">Showing {filteredProducts.length} Products</p>
                            <div className="flex items-center space-x-4">
                                <span className="text-[10px] uppercase tracking-widest text-primary/40 font-bold">Sort By</span>
                                <select
                                    className="bg-white border border-accent rounded-none px-4 py-2 text-[10px] uppercase tracking-widest font-bold focus:ring-1 focus:ring-secondary focus:border-secondary outline-none cursor-pointer text-primary"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option className="text-primary bg-white">Newest</option>
                                    <option className="text-primary bg-white">Price Low-High</option>
                                    <option className="text-primary bg-white">Price High-Low</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
