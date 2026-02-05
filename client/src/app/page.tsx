import Link from "next/link";
import ProductCard from "@/components/ProductCard";

const MOCK_PRODUCTS = [
  { id: 1, name: "Luxury Serum", price: 8500, category: "Skincare", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", badge: "Best Seller" },
  { id: 2, name: "Hydrating Moisturizer", price: 4500, category: "Skincare", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800", badge: "New" },
  { id: 3, name: "Matte Lipstick", price: 2500, category: "Makeup", image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800" },
  { id: 4, name: "Night Repair Cream", price: 9500, category: "Skincare", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800", badge: "Premium" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
          ></div>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-block mb-6 overflow-hidden">
              <h2 className="text-xs md:text-sm uppercase tracking-[0.5em] font-bold text-secondary animate-slide-up">New Collection 2026</h2>
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif mb-8 leading-[1.1] text-white tracking-tight">
              Elegance in <span className="italic text-secondary">Every Glow</span>
            </h1>
            <p className="text-lg md:text-xl font-light mb-12 max-w-xl leading-relaxed text-white/80 animate-fade-in [animation-delay:0.5s]">
              Discover our curated selection of luxury skincare and cosmetic essentials,
              crafted to unveil your natural radiance through the harmony of science and nature.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 animate-fade-in [animation-delay:0.8s]">
              <Link
                href="/shop"
                className="group relative overflow-hidden bg-secondary px-10 py-5 text-center"
              >
                <span className="relative z-10 uppercase tracking-[0.2em] text-[10px] font-bold text-white transition-colors duration-300">Shop Collection</span>
                <div className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <span className="absolute inset-0 z-20 flex items-center justify-center uppercase tracking-[0.2em] text-[10px] font-bold text-on-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">Shop Collection</span>
              </Link>
              <Link
                href="/about"
                className="group border border-white/30 hover:border-white px-10 py-5 text-center transition-colors"
              >
                <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-white">Discover Our Story</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-[10px] md:text-sm uppercase tracking-[0.3em] text-secondary mb-4">Curated for you</h2>
              <h3 className="text-3xl md:text-4xl font-serif text-primary">Featured Essentials</h3>
            </div>
            <Link href="/shop" className="text-xs uppercase tracking-widest border-b border-primary pb-1 mt-6 md:mt-0 hover:text-secondary hover:border-secondary transition-colors">
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-24 bg-background/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-secondary mb-4">The Lumina Journal</h2>
            <h3 className="text-4xl font-serif text-primary">Refined Reflections</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            <div className="group cursor-pointer">
              <div className="aspect-video overflow-hidden bg-accent/20 mb-6">
                <img
                  src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
                  alt="Blog 1"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-2">Skincare Rituals</p>
              <h4 className="text-2xl font-serif text-primary mb-4 group-hover:text-secondary transition-colors">The Science of Glow: Why Vitamin C is Vital</h4>
              <Link href="/blog" className="text-[10px] uppercase tracking-widest font-bold border-b border-primary pb-1">Read More</Link>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-video overflow-hidden bg-accent/20 mb-6">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800"
                  alt="Blog 2"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-2">Sustainable Living</p>
              <h4 className="text-2xl font-serif text-primary mb-4 group-hover:text-secondary transition-colors">5 Rituals for a Mindful Morning Beauty Routine</h4>
              <Link href="/blog" className="text-[10px] uppercase tracking-widest font-bold border-b border-primary pb-1">Read More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20 bg-accent/10 border-y border-accent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-3xl mb-4 text-primary">🌿</div>
              <h5 className="uppercase tracking-widest text-xs font-bold mb-2 text-primary">Organic</h5>
              <p className="text-sm opacity-70 text-primary">100% Natural ingredients</p>
            </div>
            <div>
              <div className="text-3xl mb-4 text-primary">🐰</div>
              <h5 className="uppercase tracking-widest text-xs font-bold mb-2 text-primary">Cruelty Free</h5>
              <p className="text-sm opacity-70 text-primary">Never tested on animals</p>
            </div>
            <div>
              <div className="text-3xl mb-4 text-primary">✨</div>
              <h5 className="uppercase tracking-widest text-xs font-bold mb-2 text-primary">Premium Quality</h5>
              <p className="text-sm opacity-70 text-primary">Dermatologically tested</p>
            </div>
            <div>
              <div className="text-3xl mb-4 text-primary">🚚</div>
              <h5 className="uppercase tracking-widest text-xs font-bold mb-2 text-primary">Free Shipping</h5>
              <p className="text-sm opacity-100 text-primary">On orders over Rs. 10,000</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
