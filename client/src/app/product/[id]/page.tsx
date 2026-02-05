"use client"
import { use, useState } from "react"
import Link from "next/link"
import { useStore } from "@/context/StoreContext"

const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "Luxury Serum",
        price: 8500,
        category: "Skincare",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
        description: "Our signature serum is formulated with high-potency Hyaluronic Acid and pure 24K gold flakes. It deeply penetrates the skin's surface to provide intense hydration and a radiant, youthful glow.",
        ingredients: "Aqua, Hyaluronic Acid, Glycerin, 24K Gold Particles, Vitamin C.",
        stock: 15
    },
    {
        id: 2,
        name: "Hydrating Moisturizer",
        price: 4500,
        category: "Skincare",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
        description: "Intense hydration in a lightweight, breathable formula. Perfect for all skin types, including sensitive skin.",
        ingredients: "Aqua, Squalane, Aloe Vera, Ceramide Complex.",
        stock: 20
    },
    {
        id: 3,
        name: "Matte Lipstick",
        price: 2500,
        category: "Makeup",
        image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800",
        description: "High-pigment matte color that lasts all day without drying your lips. Infused with shea butter.",
        ingredients: "Isododecane, Shea Butter, Vitamin E, Pigments.",
        stock: 50
    },
    {
        id: 4,
        name: "Velvet Foundation",
        price: 5500,
        category: "Makeup",
        image: "https://images.unsplash.com/photo-1599733589046-10c005739ef0?auto=format&fit=crop&q=80&w=800",
        description: "Flawless coverage with a natural velvet finish. Available in 24 inclusive shades.",
        ingredients: "Aqua, Silicones, Hyaluronic Acid, SPF 15.",
        stock: 30
    },
    {
        id: 5,
        name: "Glow Night Cream",
        price: 9500,
        category: "Skincare",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800",
        description: "Overnight recovery treatment that repairs skin barrier and restores elasticity.",
        ingredients: "Retinol, Peptides, Niacinamide, Rosehip Oil.",
        stock: 12
    },
    {
        id: 6,
        name: "Silk Shampoo",
        price: 3500,
        category: "Haircare",
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800",
        description: "Nourishing shampoo that leaves hair soft, shiny, and frizz-free. Sulfate-free formula.",
        ingredients: "Argan Oil, Keratin, Biotin, Coconut Oil.",
        stock: 45
    },
    {
        id: 7,
        name: "Gold Face Oil",
        price: 12500,
        category: "Skincare",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800",
        description: "The ultimate luxury treatment. Pure oils infused with 24K gold for maximum radiance.",
        ingredients: "Jojoba Oil, Gold Leaf, Vitamin E, Marula Oil.",
        stock: 8
    },
    {
        id: 8,
        name: "Rosy Blush",
        price: 1800,
        category: "Makeup",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800",
        description: "A natural flush for your cheeks with a hint of shimmer. Blends seamlessly.",
        ingredients: "Talc, Mica, Mineral Oil, Rose Extract.",
        stock: 60
    },
    {
        id: 9,
        name: "Crystal Cleanser",
        price: 3200,
        category: "Skincare",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800",
        description: "Gentle foaming cleanser that removes impurities without stripping moisture.",
        ingredients: "Aqua, Green Tea Extract, Aloe Vera.",
        stock: 25
    },
    {
        id: 10,
        name: "Silk Eye Mask",
        price: 4200,
        category: "Skincare",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba496?auto=format&fit=crop&q=80&w=800",
        description: "100% pure mulberry silk mask for a restful sleep and anti-aging benefits.",
        ingredients: "100% Mulberry Silk.",
        stock: 40
    },
];

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const { addToCart, toggleWishlist, isInWishlist } = useStore();
    const [quantity, setQuantity] = useState(1);

    // Find product by id
    const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id)) || MOCK_PRODUCTS[0];
    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Optional: show a success indicator
    };

    return (
        <div className="min-h-screen bg-background pb-24">
            <div className="container mx-auto px-6 py-12">
                <nav className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-12">
                    <Link href="/" className="hover:text-secondary">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/shop" className="hover:text-secondary">Shop</Link>
                    <span className="mx-2">/</span>
                    <span className="text-primary">{product.name}</span>
                </nav>

                <div className="flex flex-col md:flex-row gap-16">
                    {/* Image Gallery */}
                    <div className="flex-1">
                        <div className="aspect-[4/5] bg-accent/20 overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 space-y-12">
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-secondary mb-4">{product.category}</p>
                            <h1 className="text-5xl font-serif text-primary mb-6">{product.name}</h1>
                            <p className="text-3xl text-primary font-light">Rs. {product.price.toLocaleString()}</p>
                        </div>

                        <p className="text-primary/70 leading-relaxed max-w-lg">
                            {product.description}
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <div className="flex border border-accent">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-4 py-2 border-r border-accent hover:bg-accent/10 focus:outline-none"
                                    >
                                        -
                                    </button>
                                    <span className="px-6 py-2 flex items-center justify-center font-bold text-primary w-12">
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-4 py-2 border-l border-accent hover:bg-accent/10 focus:outline-none"
                                    >
                                        +
                                    </button>
                                </div>
                                <button
                                    onClick={handleAddToCart}
                                    className="flex-1 bg-primary text-on-primary py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary hover:text-on-secondary transition-colors"
                                >
                                    Add to Cart
                                </button>
                            </div>
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`w-full border py-4 uppercase tracking-widest text-xs font-bold transition-all flex items-center justify-center gap-2 ${isWishlisted
                                    ? 'bg-red-50 border-red-200 text-red-600'
                                    : 'border-primary text-primary hover:bg-primary hover:text-on-primary'
                                    }`}
                            >
                                {isWishlisted ? 'Wishlisted ❤️' : 'Add to Wishlist 🤍'}
                            </button>
                        </div>

                        <div className="pt-12 border-t border-accent">
                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Ingredients</h4>
                                    <p className="text-sm text-primary/60 leading-relaxed">{product.ingredients}</p>
                                </div>
                                <div>
                                    <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Shipping</h4>
                                    <p className="text-sm text-primary/60 leading-relaxed">
                                        Free standard shipping on all orders over Rs. 10,000.
                                        Delivered in sustainable, premium packaging.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
