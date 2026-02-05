"use client"
import Link from "next/link";

export default function Register() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center py-24 px-6">
            <div className="max-w-md w-full">
                <div className="text-center mb-12">
                    <h2 className="text-xs uppercase tracking-[0.3em] text-secondary mb-4">Join Our Exclusive Community</h2>
                    <h1 className="text-3xl md:text-4xl font-serif text-primary">Create Account</h1>
                </div>

                <div className="bg-background/50 backdrop-blur-sm p-6 md:p-10 border border-accent shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                        </svg>
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Full Name</label>
                            <input
                                type="text"
                                required
                                className="w-full border-b border-accent py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-primary placeholder:text-primary/30"
                                placeholder="Jane Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Email Address</label>
                            <input
                                type="email"
                                required
                                className="w-full border-b border-accent py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-primary placeholder:text-primary/30"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Password</label>
                            <input
                                type="password"
                                required
                                minLength={8}
                                className="w-full border-b border-accent py-3 focus:outline-none focus:border-primary transition-colors bg-transparent text-primary placeholder:text-primary/30"
                                placeholder="Min. 8 characters"
                            />
                        </div>

                        <button className="w-full bg-primary text-on-primary py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary hover:text-on-secondary transition-colors mt-8">
                            Join Securly
                        </button>
                    </form>

                    <div className="mt-12 flex flex-col items-center space-y-4">
                        <div className="flex items-center space-x-2 text-[8px] uppercase tracking-widest text-primary/40">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <span>256-bit SSL Protected Registration</span>
                        </div>
                        <p className="text-xs text-primary uppercase tracking-widest">
                            Already have an account?
                            <Link href="/login" className="text-secondary font-bold ml-2 hover:underline">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
