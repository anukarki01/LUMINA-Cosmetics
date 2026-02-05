"use client"
import Link from "next/link"

const BLOG_POSTS = [
    {
        id: 1,
        title: "The Science of Glow: Why Vitamin C is Vital",
        excerpt: "Discover the potent benefits of stable Vitamin C and how it transforms your skin's radiance from within.",
        category: "Skincare",
        date: "Feb 15, 2026",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        title: "5 Rituals for a Mindful Morning Beauty Routine",
        excerpt: "Beauty is more than skin deep. Learn how to incorporate mindfulness into your morning skincare ritual.",
        category: "Rituals",
        date: "Feb 12, 2026",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        title: "Sustainable Beauty: Our Commitment to the Earth",
        excerpt: "A deep dive into LUMINA's journey towards zero-waste packaging and ethically sourced ingredients.",
        category: "Sustainability",
        date: "Feb 10, 2026",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        title: "The Velvet Revolution: Mastering the Perfect Base",
        excerpt: "Tips and tricks from our head artist on achieving a flawless, breathable foundation finish.",
        category: "Makeup",
        date: "Feb 05, 2026",
        image: "https://images.unsplash.com/photo-1599733589046-10c005739ef0?auto=format&fit=crop&q=80&w=800"
    }
];

export default function Blog() {
    return (
        <div className="min-h-screen bg-background pb-24">
            <div className="bg-accent/30 py-32 border-b border-accent relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50"></div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h2 className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-secondary mb-6">The Lumina Journal</h2>
                    <h1 className="text-4xl md:text-6xl font-serif text-primary mb-6">Refined <span className="italic">Reflections</span></h1>
                    <p className="text-primary/60 max-w-lg mx-auto uppercase tracking-widest text-[10px] md:text-xs leading-relaxed">
                        Science, nature, and the art of beauty.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
                    {BLOG_POSTS.map((post) => (
                        <div key={post.id} className="group cursor-pointer">
                            <div className="aspect-[16/9] overflow-hidden bg-accent/20 mb-8 relative">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2">
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-secondary">{post.category}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <p className="text-[10px] uppercase tracking-widest text-primary/40 font-bold">{post.date}</p>
                                <h3 className="text-3xl font-serif text-primary group-hover:text-secondary transition-colors">{post.title}</h3>
                                <p className="text-primary/70 leading-relaxed font-light">{post.excerpt}</p>
                                <Link
                                    href={`/blog/${post.id}`}
                                    className="inline-block border-b border-secondary pb-1 text-[10px] uppercase tracking-widest font-bold text-secondary hover:text-primary hover:border-primary transition-colors"
                                >
                                    Read Article
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
