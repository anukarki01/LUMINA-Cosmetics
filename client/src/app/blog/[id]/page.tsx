"use client"
import { use } from "react"
import Link from "next/link"

const BLOG_POSTS = [
    {
        id: 1,
        title: "The Science of Glow: Why Vitamin C is Vital",
        content: "Detailed content about Vitamin C benefits...",
        category: "Skincare",
        date: "Feb 15, 2026",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
    },
    // ... same posts as in blog page
];

export default function BlogDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const post = BLOG_POSTS.find(p => p.id === parseInt(id)) || BLOG_POSTS[0];

    return (
        <div className="min-h-screen bg-background pb-24 pt-32">
            <div className="container mx-auto px-6 max-w-3xl">
                <nav className="text-[10px] uppercase tracking-widest opacity-60 mb-12">
                    <Link href="/blog" className="hover:text-secondary">Journal</Link>
                    <span className="mx-2">/</span>
                    <span className="text-primary">{post.category}</span>
                </nav>

                <div className="space-y-12 animate-fade-in">
                    <div className="space-y-4">
                        <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">{post.date}</p>
                        <h1 className="text-5xl md:text-6xl font-serif text-primary leading-tight">{post.title}</h1>
                    </div>

                    <div className="aspect-video bg-accent/20 overflow-hidden">
                        <img src={post.image} className="w-full h-full object-cover" alt={post.title} />
                    </div>

                    <div className="prose prose-lg max-w-none text-primary/80 leading-relaxed font-light space-y-8">
                        <p>Beauty is an evolving journey, a ritual of self-care and discovery. At LUMINA, we believe that understanding the ingredients you apply to your skin is as important as the results they provide.</p>
                        <p>This article explores the transformative power of {post.category === 'Skincare' ? 'Vitamin C' : 'Mindfulness'} in your daily routine. Science shows that consistency and quality are the cornerstones of long-term radiance.</p>
                        <blockquote className="border-l-4 border-secondary pl-8 italic text-2xl font-serif text-primary py-4">
                            "The true essence of beauty lies in the harmony between nature and science."
                        </blockquote>
                        <p>As we continue to develop our range of luxury products, our commitment remains the same: pure ingredients, ethical practices, and visible brilliance for every skin type.</p>
                    </div>

                    <div className="pt-24 border-t border-accent flex justify-between items-center">
                        <Link href="/blog" className="text-[10px] uppercase tracking-widest font-bold text-primary hover:text-secondary transition-colors">← Back to Journal</Link>
                        <div className="flex space-x-4">
                            <span className="text-[10px] uppercase tracking-widest text-primary/40 font-bold underline decoration-secondary">Share</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
