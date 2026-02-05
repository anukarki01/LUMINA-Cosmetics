export default function About() {
    return (
        <div className="min-h-screen bg-background pb-24">
            <div className="bg-accent/10 py-32 border-b border-accent">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-xs uppercase tracking-[0.4em] text-secondary mb-6">Our Story</h2>
                    <h1 className="text-6xl font-serif text-primary mb-12">Pure. Potent. <span className="italic">Proven.</span></h1>
                </div>
            </div>

            <div className="container mx-auto px-6 py-24">
                <div className="max-w-3xl mx-auto space-y-12">
                    <p className="text-xl font-light leading-relaxed text-primary/80">
                        Founded in 2026, LUMINA was born from a desire to bridge the gap between medical-grade science and high-end luxury beauty. We believe that what you put on your skin should be as clean as it is effective.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-12">
                        <div>
                            <h3 className="text-xs uppercase tracking-widest font-bold mb-6 text-primary">Our Philosophy</h3>
                            <p className="text-sm text-primary leading-relaxed">
                                We source the rarest botanical extracts and pair them with clinically proven actives like stable Vitamin C and multi-molecular weight Hyaluronic Acid.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xs uppercase tracking-widest font-bold mb-6 text-primary">Sustainability</h3>
                            <p className="text-sm text-primary leading-relaxed">
                                Every bottle is made from recyclable glass, and our outer packaging is 100% biodegradable. We are committed to a zero-waste future.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
